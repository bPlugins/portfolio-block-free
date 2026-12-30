/**
 * The link button's text when a block has none of its own.
 *
 * Translated in PHP and printed before the block's scripts by
 * PortfolioBlock\Init, so the front end does not have to load wp-i18n for two
 * words. A page cached before that existed has no such value and shows the
 * English text, as before.
 */
const FALLBACK = { explore: "Explore", viewProject: "View Project" };

export const defaultLinkText = (key) => {
  const text = window.portfolioBlockData?.linkTexts?.[key];

  return "string" === typeof text && text ? text : FALLBACK[key];
};
