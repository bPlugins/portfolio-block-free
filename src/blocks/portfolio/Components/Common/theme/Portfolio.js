import { useEffect, useRef, useState } from "react";
import camelCase from "../../../utils/camelCase";
import isInCategory from "../../../utils/isInCategory";
import Peekbox from "peekbox";
import Filter from "../Filter";
import { imageUrl } from "../../../utils/placeholder";
import { escapeHtml, safeMediaUrl, safeUrl, sanitizeHtml } from "../../../../../utils/security";

// The lightbox writes its caption with innerHTML, so every part is escaped.
// The link is an icon, so it is named after the item. "#" is what a new item is
// saved with: it leads nowhere, so it counts as no link.
const captionHtml = (title, link, newTab) => {
  const url = safeUrl(link);

  if (!url || "#" === url) {
    return sanitizeHtml(escapeHtml(title));
  }

  const label = title || window.portfolioBlockData?.linkTexts?.viewProject || "View Project";

  return sanitizeHtml(
    `${escapeHtml(title)} <a${newTab ? ' target="_blank"' : ""} href="${escapeHtml(url)}" aria-label="${escapeHtml(label)}"></a>`
  );
};

// Peekbox centres the image in the space above the caption, so a small image
// leaves its caption far below it. The earlier lightbox kept the caption right
// under the image: measure the empty space below the image and let style.scss
// lift the caption by that much. Measured again when the image or its area
// changes size (window resize, full screen, thumbnails on or off).
const keepCaptionUnderImage = (viewer, { el, area, media, zoom }) => {
  const image = media?.querySelector(".peekbox-image");
  if (!zoom || !image) {
    return;
  }

  const update = () => {
    // Unlike getBoundingClientRect(), these ignore zooming and panning.
    const height = zoom.sideways ? image.offsetWidth : image.offsetHeight;
    const space = Math.max(0, (area.clientHeight - height) / 2);
    el.style.setProperty("--portfolio-block-caption-lift", `${space}px`);
  };

  update();

  if (typeof ResizeObserver !== "undefined") {
    const observer = new ResizeObserver(update);
    observer.observe(image);
    observer.observe(area);
    viewer.once("destroy", () => observer.disconnect());
  }
};

// Block themes render the editor inside an iframe. Isotope must come from the
// same window as the gallery element, otherwise its `instanceof HTMLElement`
// check fails and no items get laid out.
const getIsotope = (galleryEl) => {
  const ownerWindow = galleryEl?.ownerDocument?.defaultView || window;

  return (
    ownerWindow.Isotope ||
    (ownerWindow === window && typeof Isotope !== "undefined" ? Isotope : null)
  );
};

const Portfolio = ({
  attributes,
  id,
  isEditor,
  activeIndex,
  setActiveIndex,
}) => {
  const {
    categories,
    portfolios,
    columns,
    columnGap,
    rowGap,
    itemHeight,
    itemHoverEffect,
    titleStyle,
    border,
    portfolioBlock,
  } = attributes;
  const { linkSettings, filter } = portfolioBlock;

  const [itemWidth, setItemWidth] = useState("");
  const pfbColumn = useRef(null);
  const galleryRef = useRef(null);
  const [filterKey, setFilterKey] = useState("*");
  const isotope = useRef();
  const [isotopeArrived, setIsotopeArrived] = useState(false);

  // In the editor's iframe the block can be drawn before Isotope has loaded.
  // Look again for up to 10 seconds; nothing to do when it is already there.
  useEffect(() => {
    if (getIsotope(galleryRef.current)) {
      return;
    }

    let tries = 0;
    const timer = setInterval(() => {
      const found = !!getIsotope(galleryRef.current);

      if (found || ++tries >= 100) {
        clearInterval(timer);
        setIsotopeArrived(found);
      }
    }, 100);

    return () => clearInterval(timer);
  }, []);

  // Lightbox (Peekbox, MIT). Same layout as the earlier lightbox: counter on
  // the left; zoom, slideshow, full screen, thumbnails and close on the right;
  // a thumbnail strip; click on the image zooms. The pfbFancyBox classes stay,
  // so the caption styles (Style.js) and any custom CSS keep matching.
  useEffect(() => {
    if (!isEditor) {
      const unbind = Peekbox.bind(`[data-peekbox='pfbGallery-${CSS.escape(id)}']`, {
        className: `pfbFancyBox pfbFancyBox-${id}`,
        toolbar: {
          start: ["counter"],
          center: [],
          end: ["zoom", "slideshow", "fullscreen", "thumbnails", "close"],
        },
        thumbnails: { style: "strip", open: true, minItems: 2 },
        imageClick: "zoom",
        // Items are images only (see data-type on each item): no page is framed.
        frameHosts: [],
        defaultType: "image",
        // Translated in PHP (PortfolioBlock\Init); a missing one stays English.
        labels: window.portfolioBlockData?.lightboxLabels || {},
        on: { load: keepCaptionUnderImage },
      });

      return () => {
        unbind();
      };
    }
  }, [id]);

  // Measure column width
  useEffect(() => {
    const updateWidth = () => {
      if (pfbColumn.current) {
        const width = pfbColumn.current.clientWidth;
        if (width > 0) {
          setItemWidth(width);
        }
      }
    };

    updateWidth();

    let observer;
    if (pfbColumn.current && typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(() => {
        updateWidth();
      });
      observer.observe(pfbColumn.current);
    } else {
      window.addEventListener("resize", updateWidth);
    }

    return () => {
      if (observer) {
        observer.disconnect();
      } else {
        window.removeEventListener("resize", updateWidth);
      }
    };
  }, [columns, columnGap, border]);

  // Whether an item belongs to the chosen category. Compared directly, not with
  // a CSS selector: a key such as "3DDesign" is not a valid class selector, and
  // the error it threw removed the whole portfolio from the page.
  const isInFilter = (item) => isInCategory(item, filterKey, categories);

  const matchesFilter = (itemEl) =>
    isInFilter(portfolios?.[Array.from(itemEl.parentNode?.children || []).indexOf(itemEl)]);

  // Isotope init
  useEffect(() => {
    const galleryEl = galleryRef.current;
    if (!galleryEl || !itemWidth) {
      return;
    }

    const isoOptions = {
      itemSelector: ".galleryItem",
      masonry: {
        fitWidth: true,
        columnWidth: itemWidth,
        gutter: columnGap,
      },
      stagger: 30,
      transitionDuration: "0.5s",
      // Call the filter function with the item element, with or without jQuery.
      isJQueryFiltering: false,
    };

    // Isotope starts again when the column width changes (window resize, phone
    // rotation): keep the category the visitor chose.
    if (filterKey !== "*") {
      isoOptions.filter = matchesFilter;
    }

    const IsotopeClass = getIsotope(galleryEl);

    if (IsotopeClass) {
      try {
        isotope.current = new IsotopeClass(galleryEl, isoOptions);
        if (isotope.current && isotope.current.options) {
          galleryEl.classList.remove("isotopeNotInit");
        }
      } catch (error) {
        // eslint-disable-next-line no-console
        console.log("Isotope init error:", error);
      }
    }

    return () => {
      try {
        if (isotope.current && typeof isotope.current.destroy === "function") {
          isotope.current.destroy();
          isotope.current = null;
        }
      } catch (error) {
        // eslint-disable-next-line no-console
        console.log("Isotope cleanup error:", error);
      }
    };
  }, [portfolios?.length, columns, columnGap, rowGap, itemWidth, itemHeight, isotopeArrived]);

  // Filtering logic
  useEffect(() => {
    if (
      isotope.current &&
      isotope.current.options &&
      typeof isotope.current.arrange === "function"
    ) {
      isotope.current.arrange({
        filter: filterKey === "*" ? "*" : matchesFilter,
      });
      return;
    }

    // Fallback when Isotope is unavailable: show/hide items directly
    galleryRef.current
      ?.querySelectorAll(".galleryItem")
      .forEach((itemEl) => {
        itemEl.style.display = matchesFilter(itemEl) ? "" : "none";
      });
  }, [filterKey, portfolios?.length, isotopeArrived]);

  // Escaped, so an id typed by hand cannot add CSS (see Style.js).
  const portfolioSl = `#${CSS.escape(id)} .pfbPortfolio`;

  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
            ${portfolioSl} .gallery .galleryItem {
              width: ${itemWidth}px;
            }
           
          `.replace(/\s+/g, " "),
        }}
      />

      <div className="pfbPortfolio">
        {/* Filter buttons */}
        {(categories?.length > 0 || filter?.allCategoryTxt) && (
          <Filter
            allCategoryTxt={filter?.allCategoryTxt}
            id={`filter-${id}`}
            categories={categories}
            filterKey={filterKey}
            setFilterKey={setFilterKey}
          />
        )}

        {/* Column sizer for isotope */}
        <div
          className={`pfbColumnSizer columns-${columns.desktop} columns-tablet-${columns.tablet} columns-mobile-${columns.mobile}`}
        >
          <div className="pfbColumn" ref={pfbColumn}></div>
        </div>

        {/* Gallery */}
        <div
          ref={galleryRef}
          id={`gallery-${id}`}
          className="gallery isotopeNotInit"
          // For the plain grid shown until Isotope has laid out the items.
          style={{
            "--portfolio-block-columns": columns.desktop,
            "--portfolio-block-columns-tablet": columns.tablet,
            "--portfolio-block-columns-mobile": columns.mobile,
          }}
        >
          {portfolios?.map((item, index) => {
            const { image, title, link, cats } = item;
            const itemClasses = `galleryItem ${cats
              ?.map((cat) => camelCase(cat))
              .join(" ")} ${isEditor && index === activeIndex ? "bPlNowEditing" : ""
              }`;

            if (isEditor) {
              return (
                <div
                  key={index}
                  onClick={() => setActiveIndex?.(index)}
                  className={itemClasses}
                >
                  <figure className={`galleryFigure ${itemHoverEffect}`}>
                    <img
                      loading="lazy"
                      src={imageUrl(image)}
                      alt={image?.alt || image?.title}
                    />
                    <figcaption className={titleStyle}>
                      <p>{title}</p>
                    </figcaption>
                  </figure>
                </div>
              );
            }

            return (
              <a
                key={index}
                className={itemClasses}
                // Only the items on screen: the lightbox takes every element with this.
                data-peekbox={isInFilter(item) ? `pfbGallery-${id}` : undefined}
                // Always an image. Without it Peekbox plays a YouTube or Vimeo address,
                // which loads those services.
                data-type="image"
                href={safeMediaUrl(imageUrl(image))}
                data-caption={captionHtml(title, link, linkSettings?.openInNewTab)}
              >
                <figure className={`galleryFigure ${itemHoverEffect}`}>
                  <img
                    loading="lazy"
                    src={imageUrl(image)}
                    alt={image?.alt || image?.title}
                  />
                  <figcaption className={titleStyle}>
                    <p>{title}</p>
                  </figcaption>
                </figure>
              </a>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Portfolio;
