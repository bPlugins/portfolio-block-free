const path = require("path");
const defaultConfig = require("@wordpress/scripts/config/webpack.config");
const ESLintPlugin = require("eslint-webpack-plugin");
const TerserPlugin = require("terser-webpack-plugin");
const MaxLineLengthPlugin = require("./build-tools/max-line-length-plugin");
const TidyCssPlugin = require("./build-tools/tidy-css-plugin");

/**
 * Minified output, but wrapped instead of one endless line.
 *
 * Terser puts an entire entry on a single line by default. That is valid
 * JavaScript and browsers do not care, but the plugin review's automated
 * scanner reads code line by line against a per-line budget and skips a file
 * whose line is over it ("JavaScript source exceeds automated review limits").
 *
 * max_line_len only allows a line break where one is already legal, between
 * statements. Nothing is renamed, reordered or left unminified.
 *
 * The other options are copied from @wordpress/scripts' webpack config. They
 * have to be repeated because `optimization.minimizer` below replaces theirs
 * outright, and without them the `translators:` comments that `npm run i18n`
 * collects are stripped and the i18n function names are free to be mangled.
 */
const minifyJs = new TerserPlugin({
  parallel: true,
  terserOptions: {
    format: {
      comments: /translators:/i,
      max_line_len: 500,
    },
    compress: {
      passes: 2,
    },
    mangle: {
      reserved: ["__", "_n", "_nx", "_x"],
    },
  },
  extractComments: false,
});

const plugins = defaultConfig.plugins.filter((p) => {
  if (
    Object.values(p).length === 2 &&
    Object.values(p)?.[1]["filename"] &&
    Object.values(p)?.[1]["filename"] === "[name]-rtl.css"
  ) {
    return false;
  }
  return true;
});

module.exports = {
  ...defaultConfig,
  entry: {
    ...defaultConfig.entry(),
    "admin-post": "./src/admin/post.js",
    "admin-dashboard": "./src/admin/dashboard.js",
    "template-library": "./src/template-library/index.js",
  },
  plugins: [
    ...plugins,
    new ESLintPlugin(),
    // Removes unused shared styles and limits general ones to this plugin.
    new TidyCssPlugin(),
    /*
     * Guards the Terser max_line_len setting that keeps the bundle
     * reviewable. Losing it still gives a working build; the release would
     * just be rejected again later. This turns that into a failed build.
     */
    new MaxLineLengthPlugin({ limit: 100000 }),
  ],
  resolve: {
    ...defaultConfig.resolve,
    // The packages bpl-tools imports are this plugin's devDependencies. bpl-tools
    // sits next to the plugin, where Node would not look into the plugin's
    // node_modules, so it is named here as the last place to look.
    modules: [
      ...(defaultConfig.resolve?.modules || ["node_modules"]),
      path.resolve(__dirname, "node_modules"),
    ],
    alias: {
      ...defaultConfig.resolve?.alias,
      // bpl-tools has its own, older Immer. Every import, bpl-tools' included,
      // gets this plugin's copy, so the bundle holds one up-to-date Immer.
      immer$: path.resolve(__dirname, "node_modules/immer/dist/immer.mjs"),
    },
  },
  module: {
    ...defaultConfig.module,
    rules: [
      ...defaultConfig.module.rules,
      {
        // bpl-tools' package.json lists Components/index.js as having side
        // effects (it imports the shared style.scss). A production build still
        // drops the barrel's unused re-exports, but `npm start` (development
        // mode) does not track used exports, so it bundled every control in
        // the barrel, IconLibrary included, with its icon chunks
        // (bpl-icons-*.js, single lines over 1 MB that MaxLineLengthPlugin
        // rejects). Marked side-effect free here, imports from the barrel go
        // straight to the control's own file in both modes. The barrel's own
        // `import './style.scss'` is dropped with it, so
        // src/blocks/portfolio/index.js imports that stylesheet directly.
        test: /[\\/]bpl-tools[\\/]Components[\\/]index\.js$/,
        sideEffects: false,
      },
      {
        // Limits Peekbox's `.peekbox` rules to its own <dialog>.
        test: /[\\/]peekbox[\\/]dist[\\/]peekbox\.css$/,
        enforce: "pre",
        use: path.resolve(__dirname, "build-tools/scope-peekbox-css.js"),
      },
      {
        // No padlock, crown or key: nothing in this plugin is locked.
        test: /[\\/]bpl-tools[\\/]Admin[\\/]utils[\\/]icons\.js$/,
        enforce: "pre",
        loader: path.resolve(__dirname, "build-tools/drop-unused-icons.js"),
        options: {
          drop: ["upgradeProIcon", "crownIcon", "keyIcon"],
          replace: { lockIcon: "checkCircleIcon" },
        },
      },
      {
        test: /[\\/]bpl-tools[\\/]utils[\\/]icons\.js$/,
        enforce: "pre",
        loader: path.resolve(__dirname, "build-tools/drop-unused-icons.js"),
        // Empty instead of gone: the shared Notice still imports it.
        options: { replace: { crownIcon: "null" } },
      },
      {
        // The device buttons' labels can be translated.
        test: /[\\/]bpl-tools[\\/]Components[\\/]Device[\\/]Device\.js$/,
        enforce: "pre",
        use: path.resolve(__dirname, "build-tools/translate-device-labels.js"),
      },
    ],
  },
  /*
   * Deliberately not spread from defaultConfig: its splitChunks cacheGroup
   * renames each block's style.scss output, and block.json loads
   * "file:./view.css". Only the minimizer is set.
   */
  optimization: {
    minimizer: [minifyJs],
  },
};
