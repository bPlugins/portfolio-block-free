/**
 * The sample cover image of a portfolio item, served from this plugin.
 *
 * A new block's sample items have no image (block.json: url ""), and show the
 * placeholder shipped in public/images/placeholder-cover.svg instead, so
 * nothing is requested from another server.
 *
 * Blocks saved by earlier versions may still hold the old sample image address on
 * placehold.co in their saved attributes. That address is never loaded: it is
 * shown as the same local placeholder. The saved content is left untouched,
 * so nothing changes for a block until its own image is chosen.
 */

// Matches the old sample address only, to replace it. Nothing is requested from it.
const LEGACY_PLACEHOLDER = /^https?:\/\/placehold\.co\//i;

/** The local placeholder's URL, printed before the block's scripts by PortfolioBlock\Init. */
export const placeholderUrl = () =>
  "string" === typeof window.pfbPlaceholderImage ? window.pfbPlaceholderImage : "";

/** Whether a saved URL is the old remote sample image. */
export const isLegacyPlaceholder = (url) => LEGACY_PLACEHOLDER.test(String(url || "").trim());

/**
 * The URL to show for an item's image: its own image, or the local
 * placeholder when it has none or still has the old remote sample.
 */
export const imageUrl = (image) => {
  const url = String(image?.url || "").trim();

  return !url || isLegacyPlaceholder(url) ? placeholderUrl() : url;
};
