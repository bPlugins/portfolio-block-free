import {
  mobileBreakpoint,
  tabBreakpoint,
} from "../../../../../../bpl-tools/utils/data";
import {
  getBackgroundCSS,
  getBorderBoxCSS,
  getBorderCSS,
  getBoxCSS,
  getColorsCSS,
  getMultiShadowCSS,
  getSpaceCSS,
  getTypoCSS,
} from "../../../../../../bpl-tools/utils/getCSS";
import { sanitizeCSSValue } from "../../../../../../bpl-tools/utils/common";

/*
 * Block attributes are saved in post content, so anyone who can edit a post
 * (Contributors and Authors included) controls them. Every value printed
 * straight into the <style> below goes through css(): a valid value comes out
 * unchanged, while braces, semicolons, angle brackets, comments, url() and
 * @import are removed, so a value cannot close the rule and add CSS of its own.
 * The bpl-tools helpers clean their input, except getBoxCSS: it prints a saved
 * padding or margin as it is, so those go through box().
 */
const css = (value) => {
  // Again until nothing changes: removing one comment mark can join the
  // characters around it into a new one ("red//**" gives "red/*").
  let clean = sanitizeCSSValue(value);
  let previous;

  do {
    previous = clean;
    clean = sanitizeCSSValue(clean);
  } while (clean !== previous);

  return clean;
};

// The bpl-tools helpers clean a value once, so such a comment mark would be left
// open and hide every style after it. Only those values are changed here; all
// others are passed on exactly as saved.
const withoutCommentMarks = (value) => {
  if ("string" === typeof value) {
    return value.includes("*") && /\/\*|\*\//.test(sanitizeCSSValue(value)) ? css(value) : value;
  }

  if (Array.isArray(value)) {
    return value.map(withoutCommentMarks);
  }

  return value && "object" === typeof value
    ? Object.fromEntries(Object.entries(value).map(([key, item]) => [key, withoutCommentMarks(item)]))
    : value;
};

// A saved box ({ top, right, bottom, left }, or a string), each side cleaned.
// An empty side stays empty, so getBoxCSS prints the same as before.
const box = (value) => {
  if ("string" === typeof value) {
    return css(value);
  }

  return Object.fromEntries(
    ["top", "right", "bottom", "left"].map((side) => [
      side,
      value?.[side] ? css(value[side]) : "",
    ]),
  );
};

// The same for the three devices.
const boxes = (value) => ({
  desktop: box(value?.desktop),
  tablet: box(value?.tablet),
  mobile: box(value?.mobile),
});

const Style = ({ attributes = {}, id: rawId, isTitleEdit }) => {
  // The id is read from the page, where anyone who can write a post could type
  // the block's wrapper by hand. Escaped, it can only ever match that one id:
  // it cannot close a rule and add CSS of its own. Normal ids do not change.
  const id = CSS.escape(rawId);

  const {
    columns: rawColumns = {},
    columnGap: rawColumnGap,
    rowGap: rawRowGap,
    background,
    padding,
    border,
    filterBtnTypo,
    filterBtnColors,
    filterBtnHoverColors,
    isLink,
    itemHeight: rawItemHeight,
    titleBG,
    titleTypo,
    titleColor: rawTitleColor,
    portfolioStyles,
    theme,
  } = withoutCommentMarks(attributes);

  const { filter: rawFilter, item: rawItem, content } = portfolioStyles;

  const { categoryText: rawCategoryText, linkText: rawLinkText, icon: rawIcon = {} } = content;

  // The raw values, cleaned once (see css() above).
  const columns = {
    desktop: css(rawColumns?.desktop),
    tablet: css(rawColumns?.tablet),
    mobile: css(rawColumns?.mobile),
  };
  const columnGap = css(rawColumnGap);
  const rowGap = css(rawRowGap);
  const itemHeight = css(rawItemHeight);
  const titleColor = css(rawTitleColor);
  const filter = {
    ...rawFilter,
    position: css(rawFilter?.position),
    btnRadius: css(rawFilter?.btnRadius),
    gap: {
      desktop: css(rawFilter?.gap?.desktop),
      tablet: css(rawFilter?.gap?.tablet),
      mobile: css(rawFilter?.gap?.mobile),
    },
    padding: boxes(rawFilter?.padding),
    margin: boxes(rawFilter?.margin),
    btnPadding: boxes(rawFilter?.btnPadding),
  };
  const item = { ...rawItem, borderRadius: css(rawItem?.borderRadius) };
  const categoryText = { ...rawCategoryText, color: css(rawCategoryText?.color) };
  const linkText = { ...rawLinkText, color: css(rawLinkText?.color) };
  const icon = { ...rawIcon, radius: css(rawIcon?.radius) };

  // A chosen font's @import, only while Google Fonts are turned on in
  // Portfolio > Help & Demos > Settings (bpl-tools returns '' while they are
  // off). @import is only honoured at the top of a stylesheet, so it goes first.
  const googleFontLinks = [
    filterBtnTypo,
    titleTypo,
    rawCategoryText?.typo,
    rawLinkText?.typo,
  ]
    .map((typo) => getTypoCSS("", typo)?.googleFontLink || "")
    .filter((link, index, links) => link && links.indexOf(link) === index)
    .join(" ");

  // A theme this build does not ship renders as Default (see theme.js).
  const isDefault = theme !== "masonryGrid" && theme !== "cardHover";

  const portfolioSl = `#${id} .pfbPortfolio`;
  const filterSl = `${portfolioSl} .filter`;
  const galleryItemSl = `${portfolioSl}  .galleryItem`;
  const fancyCapBodySl = `.pfbFancyBox-${id} .peekbox-caption`;

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: `
      ${googleFontLinks}
      ${getTypoCSS(`${filterSl} button`, filterBtnTypo)?.styles}
      ${getTypoCSS(`${galleryItemSl} figcaption p`, titleTypo)?.styles}
      ${getTypoCSS(`${galleryItemSl} .pfbcontent .title`, titleTypo)?.styles}
      ${
        getTypoCSS(`${galleryItemSl} .pfbcontent .category`, categoryText?.typo)
          ?.styles
      }
      ${getTypoCSS(`${galleryItemSl}  .button`, linkText?.typo)?.styles}

      ${portfolioSl}{
        ${getBackgroundCSS(background)}
        padding: ${getSpaceCSS(padding)};
        ${getBorderCSS(border)};
      }

      ${filterSl} {
        text-align: ${filter?.position};
        justify-content: ${filter?.position};
        gap: ${filter?.gap?.desktop};
        padding:${getBoxCSS(filter?.padding?.desktop)};
        margin:${getBoxCSS(filter?.margin?.desktop)};

        ${getBorderBoxCSS(filter.borders)}
      }


      ${tabBreakpoint} {
        ${filterSl}{
          gap: ${filter?.gap?.tablet};

          padding:${getBoxCSS(filter?.padding?.tablet)};
          margin:${getBoxCSS(filter?.margin?.tablet)};
        }

      }

      ${mobileBreakpoint} {
        ${filterSl} {
          gap: ${filter?.gap?.mobile};
          padding:${getBoxCSS(filter?.padding?.mobile)};
          padding:${getBoxCSS(filter?.padding?.mobile)};
          margin:${getBoxCSS(filter?.margin?.mobile)};
        }
      }




      ${filterSl} select{
        ${
          filter?.type?.desktop === "dropdown"
            ? `display:block`
            : `display:none`
        };
      }

      ${tabBreakpoint} {
        ${filterSl} select{
          ${
            filter?.type?.tablet === "dropdown"
              ? `display:block`
              : `display:none`
          };
        }
      }

      ${mobileBreakpoint} {
        ${filterSl} select{
          ${
            filter?.type?.mobile === "dropdown"
              ? `display:block`
              : `display:none`
          };
        }
      }

      ${filterSl} button{
        ${getColorsCSS(filterBtnColors)}
        border-radius: ${filter?.btnRadius};
        padding:${getBoxCSS(filter?.btnPadding?.desktop)};

        ${
          filter?.type?.desktop !== "dropdown"
            ? `display:block`
            : `display:none`
        };
      }

${tabBreakpoint} {
        ${filterSl} button{
          padding:${getBoxCSS(filter?.btnPadding?.tablet)};

          ${
            filter?.type?.tablet !== "dropdown"
              ? `display:block`
              : `display:none`
          };
        }
      }

      ${mobileBreakpoint} {
        ${filterSl} button{
          padding:${getBoxCSS(filter?.btnPadding?.mobile)};
          ${
            filter?.type?.mobile !== "dropdown"
              ? `display:block`
              : `display:none`
          };
        }
      }


      ${filterSl} button:hover,
      ${filterSl} button.current{
        ${getColorsCSS(filterBtnHoverColors)}
      }

      ${portfolioSl} .pfbColumnSizer {
        grid-column-gap: ${columnGap}px;
      }

      ${portfolioSl} .galleryItem{
        ${isDefault ? `height: ${itemHeight};` : ""};

        border-radius: ${item?.borderRadius};
        margin-bottom: ${rowGap}px;
        ${getBackgroundCSS(item?.background)}

        ${
          theme === "cardHover"
            ? `box-shadow:${getMultiShadowCSS(item?.shadow)}`
            : ""
        };
      }

      ${portfolioSl} .galleryItem:hover {
        ${
          theme === "cardHover"
            ? `box-shadow:${getMultiShadowCSS(item?.boxShadow)}`
            : ""
        };
      }

      ${galleryItemSl} figcaption{
        ${getBackgroundCSS(titleBG)};
        ${isTitleEdit ? "opacity: 1;" : ""};
      }

      ${galleryItemSl} figcaption p{
        color: ${titleColor};
      }

      ${fancyCapBodySl} a {
        display: ${isLink ? "inline-flex" : "none"};
        width: 18px;
        height: 18px;
        background-repeat: no-repeat;
        background-position: center;
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20px' height='20px' viewBox='0 0 24 24' fill='%23ffffff'%3E%3Cpath d='M10 6v2H5v11h11v-5h2v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6zm11-3v8h-2V6.413l-7.793 7.794-1.414-1.414L17.585 5H13V3h8z' /%3E%3C/svg%3E");
      }

      ${fancyCapBodySl} a:hover {
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20px' height='20px' viewBox='0 0 24 24' fill='%23a78bff'%3E%3Cpath d='M10 6v2H5v11h11v-5h2v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6zm11-3v8h-2V6.413l-7.793 7.794-1.414-1.414L17.585 5H13V3h8z' /%3E%3C/svg%3E");
      }

      ${galleryItemSl} .pfbcontent .title{
        color: ${titleColor};
      }

      ${galleryItemSl} .pfbcontent .category{
        color: ${categoryText.color};
      }

      ${galleryItemSl} .button .button-icon {
        ${getBorderBoxCSS(icon?.border)};
        border-radius: ${icon?.radius};
        ${getColorsCSS(icon?.colors)};
      }

      ${galleryItemSl} .button:hover .button-icon {
        ${getColorsCSS(icon?.hoverColors)};
      }

      ${galleryItemSl}  .button{
        

        color: ${linkText?.color};
      }

      #${id} .masonry-grid .gallery{
        column-count: ${columns.desktop};
        column-gap: ${columnGap}px;
      }

      #${id} .masonry-grid .gallery .galleryItem{
        margin-bottom: ${rowGap}px;
      }

      ${tabBreakpoint} {
        #${id} .masonry-grid .gallery{
          column-count: ${columns.tablet};
        }
      }

      ${mobileBreakpoint} {
        #${id} .masonry-grid .gallery{
          column-count: ${columns.mobile};
        }
      }

      #${id} .card-hover .gallery {
        display: grid;
        grid-template-columns: repeat(${columns.desktop}, 1fr);
        column-gap: ${columnGap}px;
        row-gap: ${rowGap}px;
      }

      ${tabBreakpoint} {
        #${id} .card-hover .gallery{
          grid-template-columns: repeat(${columns.tablet}, 1fr);
        }
      }

      ${mobileBreakpoint} {
        #${id} .card-hover .gallery{
          grid-template-columns: repeat(${columns.mobile}, 1fr);
        }
      }

      `.replace(/\s+/g, " "),
      }}
    />
  );
};

export default Style;
