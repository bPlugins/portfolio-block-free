import camelCase from "./camelCase";

/**
 * Whether an item is shown while a category filter is chosen.
 *
 * Names are compared as they are: "C", "C++" and "C#" all have the key "c" (see
 * camelCase), and by key they showed each other's items. Only a name that no
 * category in the list has is compared by its key, as before, so an item saved
 * with "Web design" still belongs to the category "Web Design".
 *
 * @param {object} item       A portfolio item.
 * @param {string} filterKey  "*" for all, or the category's place in the list.
 * @param {Array}  categories The block's category names.
 * @return {boolean} True when the item is shown.
 */
const isInCategory = (item, filterKey, categories = []) => {
  const names = categories.map(String);
  const chosen = "*" === filterKey ? undefined : names[Number(filterKey)];

  // All, or a category that was just removed in the editor.
  if (undefined === chosen) {
    return true;
  }

  const key = camelCase(chosen);

  return !!item?.cats?.some((cat) => {
    const name = String(cat);

    return names.includes(name) ? name === chosen : "" !== key && camelCase(name) === key;
  });
};

export default isInCategory;
