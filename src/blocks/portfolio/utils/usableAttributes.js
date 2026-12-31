const isObject = (value) => !!value && "object" === typeof value && !Array.isArray(value);
const isText = (value) => "string" === typeof value || "number" === typeof value;
const isTextList = (value) => Array.isArray(value) && value.every(isText);

// Missing is fine everywhere below: every reader has a default for it.
const wrong = (value, test) => undefined !== value && !test(value);

const textList = (value) => (Array.isArray(value) ? value.filter(isText) : []);

const usableItem = (item) => {
  if (!isObject(item)) {
    return {};
  }

  const fixes = {};

  if (wrong(item.cats, isTextList)) {
    fixes.cats = textList(item.cats);
  }
  if (wrong(item.title, isText)) {
    fixes.title = "";
  }

  return Object.keys(fixes).length ? { ...item, ...fixes } : item;
};

// The items, or the same list when every item is good.
const usableItems = (items, keepPlaces) => {
  if (!Array.isArray(items)) {
    return [];
  }

  const next = (keepPlaces ? items : items.filter(isObject)).map(usableItem);

  return next.length === items.length && next.every((item, index) => item === items[index]) ? items : next;
};

// The object without those of the named parts that are not objects, or the same
// object. Other parts are not looked at: they can be settings of Portfolio Block
// Pro, which must stay as they are when the block is edited here.
const withParts = (object, ...names) => {
  if (!isObject(object)) {
    return {};
  }

  const damaged = names.filter((name) => wrong(object[name], isObject));

  return damaged.length
    ? Object.fromEntries(Object.entries(object).filter(([name]) => !damaged.includes(name)))
    : object;
};

// linkSettings and filter: only their text is printed on the page.
const usableTexts = (block) => {
  const next = withParts(block, "filter", "linkSettings");
  const { filter, linkSettings } = next;
  const fixes = {};

  if (wrong(filter?.allCategoryTxt, isText)) {
    fixes.filter = { ...filter, allCategoryTxt: "" };
  }
  if (wrong(linkSettings?.text, isText)) {
    fixes.linkSettings = { ...linkSettings, text: "" };
  }

  return Object.keys(fixes).length ? { ...next, ...fixes } : next;
};

/**
 * The block's values without the parts that cannot be drawn: a category or item
 * list that is not a list, an item that is not an object, a title that is not
 * text, styles without their `content` part. Such values come only from content
 * edited by hand; one of them used to leave the whole block empty. Good values
 * are returned as they are, the very same objects, and the saved content is not
 * changed by this.
 *
 * @param {object}  attributes Saved attributes.
 * @param {boolean} keepPlaces For the editor, which addresses items by their
 *                             position: a damaged item becomes an empty one
 *                             instead of being left out.
 * @return {object} Attributes that can be drawn.
 */
const usableAttributes = (attributes, keepPlaces = false) => {
  const styles = withParts(attributes.portfolioStyles, "filter", "item", "content");
  const content = withParts(styles.content, "categoryText", "linkText", "icon");

  return {
    ...attributes,
    categories: isTextList(attributes.categories) ? attributes.categories : textList(attributes.categories),
    portfolios: usableItems(attributes.portfolios, keepPlaces),
    portfolioBlock: usableTexts(attributes.portfolioBlock),
    portfolioStyles: content === styles.content ? styles : { ...styles, content },
  };
};

export default usableAttributes;
