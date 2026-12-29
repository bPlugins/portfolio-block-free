/**
 * Webpack loader for Peekbox's stylesheet: limits its `.peekbox` rules to the
 * lightbox itself, which is a <dialog>.
 *
 * As shipped, `.peekbox { position: fixed; inset: 0; … }` matches any element
 * with that class, so a theme or plugin that uses the same class name would have
 * its element cover the page. `:where()` adds no specificity, so every rule keeps
 * its weight and the lightbox looks the same. The longer names (.peekbox-caption
 * and so on) are left alone.
 *
 * @param {string} css The stylesheet.
 * @return {string} The stylesheet with the narrower selectors.
 */
module.exports = function scopePeekboxCss(css) {
	const scoped = css.replace(/\.peekbox(?![-\w])/g, ':where(dialog).peekbox');

	if (scoped === css) {
		throw new Error('scope-peekbox-css: no .peekbox selector found; check the Peekbox version.');
	}

	return scoped;
};
