import { forwardRef, useRef } from "react";

const fieldClass =
  "rounded-full border border-white/10 bg-[#121212] px-4 py-2 text-sm text-[#eadbc7] outline-none focus:border-[#7b1833]";

const SearchInput = forwardRef((props, ref) => (
  <input ref={ref} type="text" className={`w-full ${fieldClass}`} {...props} />
));

function SearchFilter({ filters, onChange, onReset }) {
  const searchRef = useRef(null);

  const handleChange = (event) => {
    onChange(event.target.name, event.target.value);
  };

  const handleReset = () => {
    onReset();
    searchRef.current?.focus();
  };

  return (
    <div className="mb-8 space-y-3">
      <SearchInput
        ref={searchRef}
        name="search"
        value={filters.search}
        onChange={handleChange}
        placeholder="Search pieces..."
        aria-label="Search pieces"
      />

      <div className="flex flex-wrap gap-3">
        <input type="number" min="0" name="minPrice" value={filters.minPrice}
          onChange={handleChange} placeholder="Min EUR" className={`w-32 ${fieldClass}`} />

        <input type="number" min="0" name="maxPrice" value={filters.maxPrice}
          onChange={handleChange} placeholder="Max EUR" className={`w-32 ${fieldClass}`} />

        <select name="sort" value={filters.sort} onChange={handleChange}
          aria-label="Sort" className={fieldClass}>
          <option value="default">Recommended</option>
          <option value="newest">Newest</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
        </select>

        <button type="button" onClick={handleReset} className={fieldClass}>
          Clear
        </button>
      </div>
    </div>
  );
}

export default SearchFilter;