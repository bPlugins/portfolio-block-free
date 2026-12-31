// A filter is known by its place in the list ("0", "1" …), not by its name: two
// names can have the same key (see utils/isInCategory.js).
const Filter = ({
  id,
  allCategoryTxt,
  categories = [],
  filterKey,
  setFilterKey,
}) => {
  const handleChange = (e) => {
    setFilterKey(e.target.value);
  };

  return (
    <div id={id} className="filter">
      <select
        value={filterKey}
        onChange={handleChange}
        className="filter-select"
        aria-label={window.portfolioBlockData?.filterLabel || "Filter by category"}
      >
        {/* Always there: without it the dropdown shows the first category while
            every item is listed, and a visitor cannot return to all of them. */}
        <option value="*">
          {allCategoryTxt || window.portfolioBlockData?.allLabel || "All"}
        </option>
        {categories.map((cat, index) => {
          const key = String(index);
          return (
            <option key={key} value={key}>
              {cat}
            </option>
          );
        })}
      </select>
      {allCategoryTxt && (
        <button
          className={filterKey === "*" ? "current" : ""}
          aria-pressed={filterKey === "*"}
          onClick={() => setFilterKey("*")}
        >
          {allCategoryTxt}
        </button>
      )}

      {categories.map((cat, index) => {
        const key = String(index);
        return (
          <button
            key={key}
            className={filterKey === key ? "current" : ""}
            aria-pressed={filterKey === key}
            onClick={() => setFilterKey(key)}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
};

export default Filter;
