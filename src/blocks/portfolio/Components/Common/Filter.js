import camelCase from "../../utils/camelCase";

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
      >
        {allCategoryTxt && <option value="*">{allCategoryTxt}</option>}
        {categories.map((cat) => {
          const key = camelCase(cat);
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
          onClick={() => setFilterKey("*")}
        >
          {allCategoryTxt}
        </button>
      )}

      {categories.map((cat) => {
        const key = camelCase(cat);
        return (
          <button
            key={key}
            className={filterKey === key ? "current" : ""}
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
