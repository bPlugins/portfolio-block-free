/**
 * Dashboard banner thumbnail.
 *
 * A self-contained SVG that showcases the plugin's main features (portfolio
 * grid, layouts, lightbox, shortcode, filters and the included blocks) with the
 * plugin name in the top header band and the bPlugins wordmark in the
 * bottom-right corner. It is exported as a `data:` URI so it can be dropped
 * straight into the Welcome/Overview banner's `<img src>`.
 *
 * The artwork is authored at 600x400 (3:2) to match the dashboard banner's
 * `aspect-ratio: 3 / 2`, so it fills the box edge to edge without cropping.
 */

// Brand palette (mirrors bpl-tools/Admin/__variables.scss).
const PRIMARY = "#6155F5";
const PRIMARY_DARK = "#4A3FD4";
const SECONDARY = "#091E42";
const FONT =
  "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

// 640x640 icon paths reused from ./icons.js so the artwork stays on-brand.
const ICON_PORTFOLIO =
  "M88 289.6L64.4 360.2L64.4 160C64.4 124.7 93.1 96 128.4 96L267.1 96C280.9 96 294.4 100.5 305.5 108.8L343.9 137.6C349.4 141.8 356.2 144 363.1 144L480.4 144C515.7 144 544.4 172.7 544.4 208L544.4 224L179 224C137.7 224 101 250.4 87.9 289.6zM509.8 512L131 512C98.2 512 75.1 479.9 85.5 448.8L133.5 304.8C140 285.2 158.4 272 179 272L557.8 272C590.6 272 613.7 304.1 603.3 335.2L555.3 479.2C548.8 498.8 530.4 512 509.8 512z";
const ICON_DEV =
  "M64 160C64 124.7 92.7 96 128 96L512 96C547.3 96 576 124.7 576 160L576 400L512 400L512 160L128 160L128 400L64 400L64 160zM0 467.2C0 456.6 8.6 448 19.2 448L620.8 448C631.4 448 640 456.6 640 467.2C640 509.6 605.6 544 563.2 544L76.8 544C34.4 544 0 509.6 0 467.2zM281 273L250 304L281 335C290.4 344.4 290.4 359.6 281 368.9C271.6 378.2 256.4 378.3 247.1 368.9L199.1 320.9C189.7 311.5 189.7 296.3 199.1 287L247.1 239C256.5 229.6 271.7 229.6 281 239C290.3 248.4 290.4 263.6 281 272.9zM393 239L441 287C450.4 296.4 450.4 311.6 441 320.9L393 368.9C383.6 378.3 368.4 378.3 359.1 368.9C349.8 359.5 349.7 344.3 359.1 335L390.1 304L359.1 273C349.7 263.6 349.7 248.4 359.1 239.1C368.5 229.8 383.7 229.7 393 239.1z";
const ICON_FASHION =
  "M290.4 70C288.9 66.4 285.4 64 281.5 64L262.5 64C258.6 64 255 66.4 253.6 70L232.9 121.7C229.7 129.7 218.3 129.7 215.1 121.7L194.4 70C192.9 66.4 189.4 64 185.5 64L176 64C149.5 64 128 85.5 128 112L128 320L512 320L512 112C512 85.5 490.5 64 464 64L358.5 64C354.6 64 351 66.4 349.6 70L328.9 121.7C325.7 129.7 314.3 129.7 311.1 121.7L290.4 70zM128 368L128 384C128 419.3 156.7 448 192 448L256 448L256 512C256 547.3 284.7 576 320 576C355.3 576 384 547.3 384 512L384 448L448 448C483.3 448 512 419.3 512 384L512 368L128 368zM320 528C311.2 528 304 520.8 304 512C304 503.2 311.2 496 320 496C328.8 496 336 503.2 336 512C336 520.8 328.8 528 320 528z";
const ICON_MARKETING =
  "M525.2 82.9C536.7 88 544 99.4 544 112L544 528C544 540.6 536.7 552 525.2 557.1C513.7 562.2 500.4 560.3 490.9 552L444.3 511.3C400.7 473.2 345.6 451 287.9 448.3L287.9 544C287.9 561.7 273.6 576 255.9 576L223.9 576C206.2 576 191.9 561.7 191.9 544L191.9 448C121.3 448 64 390.7 64 320C64 249.3 121.3 192 192 192L276.5 192C338.3 191.8 397.9 169.3 444.4 128.7L491 88C500.4 79.7 513.9 77.8 525.3 82.9zM288 384L288 384.2C358.3 386.9 425.8 412.7 480 457.6L480 182.3C425.8 227.2 358.3 253 288 255.7L288 384z";
const ICON_PHOTO =
  "M160 144C151.2 144 144 151.2 144 160L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 160C496 151.2 488.8 144 480 144L160 144zM96 160C96 124.7 124.7 96 160 96L480 96C515.3 96 544 124.7 544 160L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 160zM224 192C241.7 192 256 206.3 256 224C256 241.7 241.7 256 224 256C206.3 256 192 241.7 192 224C192 206.3 206.3 192 224 192zM360 264C368.5 264 376.4 268.5 380.7 275.8L460.7 411.8C465.1 419.2 465.1 428.4 460.8 435.9C456.5 443.4 448.6 448 440 448L200 448C191.1 448 182.8 443 178.7 435.1C174.6 427.2 175.2 417.6 180.3 410.3L236.3 330.3C240.8 323.9 248.1 320.1 256 320.1C263.9 320.1 271.2 323.9 275.7 330.3L292.9 354.9L339.4 275.9C343.7 268.6 351.6 264.1 360.1 264.1z";
const ICON_RESUME =
  "M544 144C552.8 144 560 151.2 560 160L560 480C560 488.8 552.8 496 544 496L96 496C87.2 496 80 488.8 80 480L80 160C80 151.2 87.2 144 96 144L544 144zM96 96C60.7 96 32 124.7 32 160L32 480C32 515.3 60.7 544 96 544L544 544C579.3 544 608 515.3 608 480L608 160C608 124.7 579.3 96 544 96L96 96zM240 312C270.9 312 296 286.9 296 256C296 225.1 270.9 200 240 200C209.1 200 184 225.1 184 256C184 286.9 209.1 312 240 312zM208 352C163.8 352 128 387.8 128 432C128 440.8 135.2 448 144 448L336 448C344.8 448 352 440.8 352 432C352 387.8 316.2 352 272 352L208 352zM408 208C394.7 208 384 218.7 384 232C384 245.3 394.7 256 408 256L488 256C501.3 256 512 245.3 512 232C512 218.7 501.3 208 408 208zM408 304C394.7 304 384 314.7 384 328C384 341.3 394.7 352 408 352L488 352C501.3 352 512 341.3 512 328C512 314.7 501.3 304 408 304L408 304z";

// A 640-viewBox icon scaled into a small rounded plate centred at (cx, cy).
const blockIcon = (cx, cy, path) => {
  const s = 15 / 640; // 15px glyph
  return `
  <circle cx="${cx}" cy="${cy}" r="14" fill="#ffffff" stroke="#E7E2FF" stroke-width="1.5"/>
  <g transform="translate(${cx - 7.5} ${cy - 7.5}) scale(${s})" fill="${PRIMARY}"><path d="${path}"/></g>`;
};

// A feature pill with a check badge on the left.
const chip = (x, y, label) => `
  <rect x="${x}" y="${y}" width="192" height="34" rx="10" fill="#F3F1FF"/>
  <circle cx="${x + 21}" cy="${y + 17}" r="9" fill="${PRIMARY}"/>
  <path d="M${x + 16} ${y + 17} l3.5 3.5 l6.5 -6.5" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="${x + 38}" y="${y + 22}" font-family="${FONT}" font-size="12.5" font-weight="600" fill="#3A2F8F">${label}</text>`;

// A portfolio image placeholder (sun + mountains), clipped to its rounded tile.
const tile = (x, y, w, h, grad, clip) => {
  const by = y + h;
  return `
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="url(#${grad})"/>
  <g clip-path="url(#${clip})">
    <circle cx="${x + 26}" cy="${y + 26}" r="9" fill="#ffffff" fill-opacity="0.85"/>
    <path d="M${x + 4} ${by} L${x + 32} ${y + 60} L${x + 54} ${y + 84} L${x + 78} ${y + 52} L${x + w} ${by} Z" fill="#ffffff" fill-opacity="0.5"/>
  </g>`;
};

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400" fill="none">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#F3F1FF"/></linearGradient>
    <linearGradient id="hdr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${PRIMARY}"/><stop offset="1" stop-color="${PRIMARY_DARK}"/></linearGradient>
    <linearGradient id="t1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7C71FF"/><stop offset="1" stop-color="#4A3FD4"/></linearGradient>
    <linearGradient id="t2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF8FB0"/><stop offset="1" stop-color="#FFB573"/></linearGradient>
    <linearGradient id="t3" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2DD4BF"/><stop offset="1" stop-color="#38BDF8"/></linearGradient>
    <clipPath id="c1"><rect x="40" y="182" width="100" height="110" rx="8"/></clipPath>
    <clipPath id="c2"><rect x="148" y="182" width="100" height="110" rx="8"/></clipPath>
    <clipPath id="c3"><rect x="256" y="182" width="100" height="110" rx="8"/></clipPath>
  </defs>

  <!-- Card background -->
  <rect width="600" height="400" rx="16" fill="url(#bg)"/>

  <!-- Header band -->
  <rect width="600" height="88" rx="16" fill="url(#hdr)"/>
  <rect y="46" width="600" height="42" fill="url(#hdr)"/>
  <rect x="24" y="22" width="44" height="44" rx="12" fill="#ffffff" fill-opacity="0.16"/>
  <g transform="translate(32 30) scale(0.04375)" fill="#ffffff"><path d="${ICON_PORTFOLIO}"/></g>
  <text x="80" y="46" font-family="${FONT}" font-size="22" font-weight="700" fill="#ffffff">Portfolio Block</text>
  <text x="80" y="68" font-family="${FONT}" font-size="12" font-weight="500" fill="#E2DEFF">WordPress Portfolio Suite</text>
  <rect x="502" y="30" width="74" height="26" rx="13" fill="#ffffff" fill-opacity="0.18"/>
  <text x="539" y="47" font-family="${FONT}" font-size="11" font-weight="700" fill="#ffffff" text-anchor="middle" letter-spacing="0.5">6 BLOCKS</text>

  <!-- Browser / portfolio grid mock-up -->
  <rect x="24" y="104" width="340" height="210" rx="12" fill="#ffffff" stroke="#ECE7FF" stroke-width="1.5"/>
  <circle cx="44" cy="126" r="4" fill="#FF5F57"/><circle cx="58" cy="126" r="4" fill="#FEBC2E"/><circle cx="72" cy="126" r="4" fill="#28C840"/>
  <rect x="92" y="120" width="248" height="12" rx="6" fill="#F1EEFE"/>
  <rect x="40" y="148" width="42" height="20" rx="10" fill="${PRIMARY}"/>
  <text x="61" y="162" font-family="${FONT}" font-size="10.5" font-weight="600" fill="#ffffff" text-anchor="middle">All</text>
  <rect x="90" y="148" width="46" height="20" rx="10" fill="#F1EEFE"/>
  <text x="113" y="162" font-family="${FONT}" font-size="10.5" font-weight="600" fill="${PRIMARY}" text-anchor="middle">Web</text>
  <rect x="144" y="148" width="58" height="20" rx="10" fill="#F1EEFE"/>
  <text x="173" y="162" font-family="${FONT}" font-size="10.5" font-weight="600" fill="${PRIMARY}" text-anchor="middle">Design</text>
  ${tile(40, 182, 100, 110, "t1", "c1")}
  ${tile(148, 182, 100, 110, "t2", "c2")}
  ${tile(256, 182, 100, 110, "t3", "c3")}
  <!-- Lightbox / zoom badge on the first tile -->
  <circle cx="116" cy="212" r="12" fill="#ffffff"/>
  <circle cx="113" cy="209" r="5.5" fill="none" stroke="${PRIMARY}" stroke-width="2"/>
  <line x1="117" y1="213" x2="121.5" y2="217.5" stroke="${PRIMARY}" stroke-width="2" stroke-linecap="round"/>

  <!-- Feature highlights -->
  <text x="386" y="118" font-family="${FONT}" font-size="11" font-weight="700" fill="#9A95C8" letter-spacing="1.2">KEY FEATURES</text>
  ${chip(384, 130, "7 Pro Layouts")}
  ${chip(384, 172, "Lightbox Gallery")}
  ${chip(384, 214, "Shortcode Ready")}
  ${chip(384, 256, "Filter &amp; Sort")}

  <!-- Footer: included blocks + bPlugins wordmark -->
  <line x1="24" y1="330" x2="576" y2="330" stroke="#ECE7FF" stroke-width="1.5"/>
  <text x="24" y="352" font-family="${FONT}" font-size="10.5" font-weight="700" fill="#A39EC9" letter-spacing="1">INCLUDES</text>
  ${blockIcon(112, 364, ICON_DEV)}
  ${blockIcon(150, 364, ICON_FASHION)}
  ${blockIcon(188, 364, ICON_MARKETING)}
  ${blockIcon(226, 364, ICON_PHOTO)}
  ${blockIcon(264, 364, ICON_RESUME)}
  <text x="576" y="370" font-family="${FONT}" font-size="19" font-weight="800" text-anchor="end" letter-spacing="-0.2"><tspan fill="${PRIMARY}">b</tspan><tspan fill="${SECONDARY}">Plugins</tspan></text>
</svg>`;

const dashboardThumbnail = `data:image/svg+xml,${encodeURIComponent(svg)}`;

export default dashboardThumbnail;
