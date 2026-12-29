/**
 * Webpack loader for bpl-tools/Admin/utils/icons.js: leaves out the padlock and
 * the crown.
 *
 * This plugin's own header and Welcome page use a plain arrow instead (see
 * src/admin/Components/Header.js and Welcome.js), but the icons are built when
 * the file loads, so the minifier cannot drop the unused ones by itself. An
 * import of either one now fails the build.
 *
 * @param {string} source The module.
 * @return {string} The module without the two icons.
 */
module.exports = function dropUnusedIcons(source) {
	return ['upgradeProIcon', 'crownIcon'].reduce((code, name) => {
		const next = code.replace(new RegExp(`export const ${name} = [\\s\\S]*?</svg>\\s*\\)?;?`), '');

		if (next === code) {
			throw new Error(`drop-unused-icons: ${name} not found; check the bpl-tools version.`);
		}

		return next;
	}, source);
};
