/**
 * Webpack loader for the icon files of bpl-tools: leaves out the padlock, the
 * crown and the key (options.drop).
 *
 * This plugin shows none of them (see src/admin/Components/Header.js and
 * Welcome.js), but the icons are built when the file loads, so the minifier
 * cannot drop the unused ones by itself. The build reports an import of a
 * dropped icon.
 *
 * options.replace shows another icon of the same file instead, for an icon that
 * a shared page does use: the Pricing page's "Secure checkout" padlock.
 *
 * @param {string} source The module.
 * @return {string} The module without those icons.
 */
module.exports = function dropUnusedIcons(source) {
	const { drop = [], replace = {} } = this.getOptions();

	const swap = (code, name, by) => {
		const next = code.replace(new RegExp(`export const ${name} = [\\s\\S]*?</svg>\\s*\\)?;?`), by);

		if (next === code) {
			throw new Error(`drop-unused-icons: ${name} not found; check the bpl-tools version.`);
		}

		return next;
	};

	const code = drop.reduce((result, name) => swap(result, name, ''), source);

	return Object.keys(replace).reduce((result, name) => swap(result, name, `export const ${name} = ${replace[name]};`), code);
};
