import { safeUrl } from "../../../../../utils/security";
import { useState, useEffect, useRef } from "react";
import camelCase from "../../../utils/camelCase";
import Filter from "../Filter";
import { imageUrl } from "../../../utils/placeholder";
import { defaultLinkText } from "../../../utils/linkText";
import { ExternalLinkIcon } from "../../../utils/icons";

export default function MasonryGrid({
  attributes,
  isEditor,
  activeIndex,
  setActiveIndex,
  id,
}) {
  const { portfolios = [], categories = [], portfolioBlock } = attributes;
  const { linkSettings, filter } = portfolioBlock;

  const [filterKey, setFilterKey] = useState("*");
  const galleryRef = useRef(null);

  useEffect(() => {
    const items = galleryRef.current
      ? galleryRef.current.querySelectorAll(".galleryItem")
      : document.querySelectorAll(`#gallery-${CSS.escape(id)} .galleryItem`);
    items.forEach((item) => {
      if (filterKey === "*") {
        item.style.display = "";
      } else if (item.classList.contains(filterKey)) {
        item.style.display = "";
      } else {
        item.style.display = "none";
      }
    });
  }, [filterKey, id]);

  return (
    <div className="masonry-grid pfbPortfolio">
      {(categories?.length > 0 || filter?.allCategoryTxt) && (
        <Filter
          allCategoryTxt={filter?.allCategoryTxt}
          id={`filter-${id}`}
          categories={categories}
          filterKey={filterKey}
          setFilterKey={setFilterKey}
        />
      )}

      <div ref={galleryRef} id={`gallery-${id}`} className="gallery">
        {portfolios.map((item, index) => {
          const { image, title, link, cats = [] } = item;

          const itemClasses = [
            "galleryItem",
            cats.map((c) => camelCase(c)).join(" "),
            isEditor && index === activeIndex ? "bPlNowEditing" : "",
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <div
              key={index}
              onClick={() => setActiveIndex?.(index)}
              className={itemClasses}
            >
              <figure className="galleryFigure">
                <div className={`image-wrapper ${item.height || "medium"}`}>
                  <img
                    src={imageUrl(image)}
                    alt={image?.alt || title}
                    loading="lazy"
                    className="image"
                  />

                  <div className="overlay" />

                  <figcaption className="pfbcontent">
                    {cats.length > 0 && (
                      <span className="category">{cats.join(", ")}</span>
                    )}
                    <h3 className="title">{title}</h3>
                    {link && (
                      <a
                        href={safeUrl(link)}
                        target={linkSettings?.openInNewTab ? "_blank" : ""}
                        rel="noopener noreferrer"
                        className="button"
                        // In the editor a click selects the item; it does not leave the page.
                        onClick={isEditor ? (e) => e.preventDefault() : undefined}
                      >
                        {linkSettings?.text || defaultLinkText("viewProject")}
                        <ExternalLinkIcon />
                      </a>
                    )}
                  </figcaption>
                </div>
              </figure>
            </div>
          );
        })}
      </div>
    </div>
  );
}
