import { useState } from "react";

const initialFilters = {
  search: "",
  category: "All pieces",
  minPrice: "",
  maxPrice: "",
  sort: "default",
};

function useProductFilter(products) {
  const [filters, setFilters] = useState(initialFilters);

  const updateFilter = (name, value) => {
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const resetFilters = () => setFilters(initialFilters);

  const categories = ["All pieces", ...new Set(products.map((p) => p.category))];
  const search = filters.search.trim().toLowerCase();

  const filteredProducts = products
    .filter(
      (p) =>
        p.title.toLowerCase().includes(search) &&
        (filters.category === "All pieces" || p.category === filters.category) &&
        (filters.minPrice === "" || p.price >= Number(filters.minPrice)) &&
        (filters.maxPrice === "" || p.price <= Number(filters.maxPrice))
    )
    .sort((a, b) => {
      if (filters.sort === "price-asc") return a.price - b.price;
      if (filters.sort === "price-desc") return b.price - a.price;
      if (filters.sort === "newest") return b.id - a.id;
      return 0;
    });

  return { filters, updateFilter, resetFilters, categories, filteredProducts };
}

export default useProductFilter;