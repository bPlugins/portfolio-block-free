/**
 * Renaming a category in the block settings.
 *
 * A portfolio item stores the names of its categories, so a rename has to reach
 * the items as well as the category list. The name is saved on every key press,
 * and a half-typed name can briefly be empty or equal another category. Each
 * step therefore starts again from the items as they were when the field got
 * focus, so two categories are never merged on the way to the final name.
 */

/** What a rename starts from. Taken when the name field gets focus. */
export const startRename = (index, categories, portfolios) => ({
  index,
  name: categories[index],
  cats: portfolios.map((portfolio) => portfolio.cats),
});

/** Whether a category other than the one at `index` has this name. */
export const isNameTaken = (categories, index, name) =>
  categories.some((category, i) => i !== index && category === name);

/** The attributes to save when the category being renamed is called `name`. */
export const renameCategory = (start, name, categories, portfolios) => {
  const newCategories = [...categories];
  newCategories[start.index] = name;

  // An empty or taken name is not final: the items keep the old one. They also
  // keep it when another category in the list still has that name.
  const isFinal =
    "" !== name.trim() &&
    !isNameTaken(categories, start.index, name) &&
    !isNameTaken(categories, start.index, start.name);

  const newPortfolios = portfolios.map((portfolio, i) => {
    const cats = start.cats[i];
    if (!cats?.includes(start.name)) {
      return portfolio;
    }

    return {
      ...portfolio,
      cats: isFinal
        ? [...new Set(cats.map((cat) => (cat === start.name ? name : cat)))]
        : cats,
    };
  });

  return { categories: newCategories, portfolios: newPortfolios };
};
