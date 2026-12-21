import DOMPurify from "dompurify";

/**
 * Shared output guards for block attributes.
 *
 * Block attributes are stored in post content, so anyone who can edit a post
 * (Contributors and Authors, who lack unfiltered_html) controls them. Anything
 * that goes into innerHTML or an href has to pass through here first.
 */

const ALLOWED_SCHEMES = ["http", "https", "mailto", "tel"];

const schemeOf = (value) => {
  // Strip control characters and whitespace browsers ignore inside a scheme.
  const probe = Array.from(value)
    .filter((ch) => ch.charCodeAt(0) > 32 && 127 !== ch.charCodeAt(0))
    .join("")
    .toLowerCase();
  const match = probe.match(/^([a-z][a-z0-9+.-]*):/);

  return match ? match[1] : "";
};

/**
 * A link a visitor can safely follow: http(s), mailto, tel or a relative URL.
 * javascript:, data:, vbscript: and any other scheme become "".
 */
export const safeUrl = (url) => {
  const value = String(url || "").trim();

  if (!value) {
    return "";
  }

  const scheme = schemeOf(value);

  return scheme && !ALLOWED_SCHEMES.includes(scheme) ? "" : value;
};

/**
 * Like safeUrl(), but also keeps inline data:image/* URLs, which older blocks
 * may have saved for images. Used for image and lightbox sources.
 */
export const safeMediaUrl = (url) => {
  const value = String(url || "").trim();

  if (!value) {
    return "";
  }

  if ("data" === schemeOf(value)) {
    return /^data:image\/(png|jpe?g|gif|webp|avif|svg\+xml);/i.test(value) ? value : "";
  }

  return safeUrl(value);
};

/**
 * HTML with scripts, event handlers and unsafe URLs removed. Ordinary markup
 * and inline SVG icons are kept, so content saved before this check still
 * looks the same.
 */
export const sanitizeHtml = (html) => {
  if (null === html || undefined === html || "" === html) {
    return "";
  }

  // No DOM during a server render: return text only, never raw markup.
  if (!DOMPurify.isSupported) {
    return escapeHtml(html);
  }

  return DOMPurify.sanitize(String(html), {
    USE_PROFILES: { html: true, svg: true, svgFilters: true },
    ADD_ATTR: ["target"],
  });
};

/** Text for an HTML string: every markup character escaped. */
export const escapeHtml = (text) =>
  String(text ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

// Links opened in a new tab must not get a handle on this window.
if (DOMPurify.isSupported && DOMPurify.addHook) {
  DOMPurify.addHook("afterSanitizeAttributes", (node) => {
    if ("A" === node.tagName && "_blank" === node.getAttribute("target")) {
      node.setAttribute("rel", "noopener noreferrer");
    }
  });
}
