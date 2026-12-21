import { useContext, useEffect, useState } from "react";
import { Link } from "react-router";

import { fetchProducts } from "../api/productsApi";
import JewelryLoader from "../components/Loader";
import ProductCard from "../components/ProductCard";
import { WishlistContext } from "../Context/WishlistContext";

function Wishlist() {
  const { wishlist } = useContext(WishlistContext);
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadProducts() {
      try {
        setProducts(await fetchProducts());
      } catch {
        console.log("error");
      } finally {
        setIsLoading(false);
      }
    }

    loadProducts();
  }, []);

  if (isLoading) return <JewelryLoader />;

  const likedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <section className="mx-auto min-h-[60vh] max-w-7xl px-5 py-16 sm:px-8">
      <h1 className="mb-9 font-serif text-4xl text-[#eadbc7]">
        Wishlist
      </h1>

      {likedProducts.length === 0 ? (
        <div className="text-center text-white/50">
          <p>Your wishlist is empty.</p>
          <Link to="/" className="mt-4 inline-block text-[#d7c1a5] underline">
            Discover our collection
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {likedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Wishlist;