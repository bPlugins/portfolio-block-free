const isObject = (value) => !!value && "object" === typeof value && !Array.isArray(value);
const isText = (value) => "string" === typeof value || "number" === typeof value;

/**
 * The block's values without the parts that cannot be drawn: a category or item
 * list that is not a list, an item that is not an object, a title that is not
 * text. Such values come only from content edited by hand; one of them used to
 * leave the whole block empty. Good values are returned as they are, and the
 * saved content is never changed.
 *
 * For the page only: the editor addresses items by their position in the list.
 *
 * @param {object} attributes Saved attributes.
 * @return {object} Attributes that can be drawn.
 */
const usableAttributes = (attributes) => {
  const list = (value, test) => (Array.isArray(value) ? value.filter(test) : []);

  return {
    ...attributes,
    categories: list(attributes.categories, isText),
    portfolios: list(attributes.portfolios, isObject).map((item) => {
      const next = { ...item };

      if (undefined !== item.cats) {
        next.cats = list(item.cats, isText);
      }
      if (undefined !== item.title && !isText(item.title)) {
        next.title = "";
      }

      return next;
    }),
  };
};

export default usableAttributes;
