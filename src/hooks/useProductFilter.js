import { useState } from "react";

const initialFilters = {
  search: "",
  category: "All pieces",
  minPrice: "",
  maxPrice: "",
};

function useProductFilter(products) {
  const [filters, setFilters] = useState(initialFilters);

  const updateFilter = (name, value) => {
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const resetFilters = () => setFilters(initialFilters);

  const categories = ["All pieces", ...new Set(products.map((p) => p.category))];
  const search = filters.search.trim().toLowerCase();

  const filteredProducts = products.filter(
    (p) =>
      p.title.toLowerCase().includes(search) &&
      (filters.category === "All pieces" || p.category === filters.category) &&
      (filters.minPrice === "" || p.price >= Number(filters.minPrice)) &&
      (filters.maxPrice === "" || p.price <= Number(filters.maxPrice))
  );

  return { filters, updateFilter, resetFilters, categories, filteredProducts };
}

export default useProductFilter;