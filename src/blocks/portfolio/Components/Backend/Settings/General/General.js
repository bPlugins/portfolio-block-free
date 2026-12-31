import { useState } from "@wordpress/element";
import { __, sprintf } from "@wordpress/i18n";
import {
  PanelBody,
  SelectControl,
  TextControl,
  RangeControl,
  Tooltip,
  Button,
  Dashicon,
  CheckboxControl,
  PanelRow,
  ToggleControl,
  __experimentalNumberControl as NumberControl,
} from "@wordpress/components";
import { heightOptions, themeOptions } from "../../../../utils/options";
import { themeSwitch } from "../../../../utils/functions";
import { produce } from "immer";
import { isLegacyPlaceholder } from "../../../../utils/placeholder";
import {
  isNameTaken,
  renameCategory,
  startRename,
} from "../../../../utils/renameCategory";
import {
  Label,
  Device,
  HelpPanel,
  InlineDetailMediaUpload,
} from "../../../../../../../../bpl-tools/Components";
import { gearIcon } from "../../../../../../../../bpl-tools/utils/icons";
import { updateData } from "../../../../../../../../bpl-tools/utils/functions";

// The gaps are saved as numbers; an emptied field means no gap.
const toGap = (value) => Math.max(0, parseInt(value, 10) || 0);

const General = ({
  attributes,
  setAttributes,
  device,
  activeIndex,
  setActiveIndex,
}) => {
  const {
    theme,
    portfolioBlock,
    categories,
    portfolios,
    columns,
    columnGap,
    rowGap,
  } = attributes;
  const { linkSettings, filter } =
    portfolioBlock;

  // The category being renamed, as it was when its field got focus.
  const [renaming, setRenaming] = useState(null);

  const changeCategoryName = (index, name) => {
    const start =
      renaming?.index === index
        ? renaming
        : startRename(index, categories, portfolios);

    setRenaming(start);
    setAttributes(renameCategory(start, name, categories, portfolios));
  };

  const finishCategoryName = (index) => {
    const name = categories[index];

    // An empty name, or one another category has, goes back to the old name.
    if (
      renaming?.index === index &&
      name !== renaming.name &&
      ("" === name.trim() || isNameTaken(categories, index, name))
    ) {
      setAttributes(
        renameCategory(renaming, renaming.name, categories, portfolios),
      );
    }

    setRenaming(null);
  };

  const addPortfolio = () => {
    setAttributes({
      portfolios: [
        ...portfolios,
        {
          image: {
            id: null,
            url: "",
            alt: "",
            title: "",
          },
          title: sprintf(
            /* translators: %d: Number of the new portfolio item. */
            __("Portfolio %d", "portfolio-block"),
            portfolios.length + 1
          ),
          link: "#",
          cats: [],
          height: "medium",
          description: "",
        },
      ],
    });

    setActiveIndex(portfolios.length);
  };

  const updatePortfolio = (type, val, otherIndex = null) => {
    const newPortfolios = produce(portfolios, (draft) => {
      if (null !== otherIndex) {
        draft[activeIndex][type][otherIndex] = val;
      } else {
        draft[activeIndex][type] = val;
      }
    });
    setAttributes({ portfolios: newPortfolios });
  };

  const duplicatePortfolio = (e) => {
    e.preventDefault();

    setAttributes({
      portfolios: [
        ...portfolios.slice(0, activeIndex),
        { ...portfolios[activeIndex] },
        ...portfolios.slice(activeIndex),
      ],
    });

    setActiveIndex(activeIndex + 1);
  };

  const removePortfolio = (e) => {
    e.preventDefault();

    setAttributes({
      portfolios: [
        ...portfolios.slice(0, activeIndex),
        ...portfolios.slice(activeIndex + 1),
      ],
    });

    setActiveIndex(0 === activeIndex ? 0 : activeIndex - 1);
  };

  const {
    image = {},

    title = "",

    link = "",
    cats = [],
    height = "",
  } = portfolios[activeIndex] || {};

  return (
    <>
      <HelpPanel
        slug="portfolio-block"
        docsLink="https://bplugins.com/docs/portfolio-block/"
      />

      <PanelBody className="bPlPanelBody">
        <SelectControl
          label={__("Themes:", "portfolio-block")}
          labelPosition="left"
          value={theme}
          options={themeOptions}
          onChange={(val) => setAttributes(themeSwitch(val, attributes))}
          help={__(
            "Changing the theme also changes some settings.",
            "portfolio-block",
          )}
        />
      </PanelBody>

      <PanelBody
        className="bPlPanelBody addRemoveItems"
        title={__("Add or Remove Categories", "portfolio-block")}
        initialOpen={true}

      >
        <TextControl
          label={__(`"All Category" Button Label:`, "portfolio-block")}
          value={filter?.allCategoryTxt}
          onChange={(v) =>
            setAttributes({
              portfolioBlock: updateData(
                portfolioBlock,
                v,
                "filter",
                "allCategoryTxt",
              ),
            })
          }
          help={__(
            "Leave this field empty to hide the 'All Category' button.",
            "portfolio-block",
          )}
        />
        {categories.map((category, index) => (
          <PanelRow key={index}>
            <Label className="">
              {sprintf(
                /* translators: %d: Category number. */
                __("Cat %d:", "portfolio-block"),
                index + 1,
              )}
            </Label>
            <TextControl
              value={category}
              onFocus={() =>
                setRenaming(startRename(index, categories, portfolios))
              }
              onChange={(val) => changeCategoryName(index, val)}
              onBlur={() => finishCategoryName(index)}
              help={
                renaming?.index === index &&
                category !== renaming.name &&
                "" !== category.trim() &&
                isNameTaken(categories, index, category)
                  ? __(
                      "Another category already has this name.",
                      "portfolio-block",
                    )
                  : undefined
              }
            />

            <Tooltip
              text={__("Remove this category", "portfolio-block")}
              placement="top"
              position="top"
            >
              <Button
                className="removeCategory"
                onClick={(e) => {
                  e.preventDefault();

                  const removedCategory = categories[index];
                  const newCategories = [
                    ...categories.slice(0, index),
                    ...categories.slice(index + 1),
                  ];

                  // Remove the category from portfolio items
                  const newPortfolios = portfolios.map((portfolio) => ({
                    ...portfolio,
                    cats: (portfolio.cats || []).filter(
                      (cat) => cat !== removedCategory,
                    ),
                  }));

                  setAttributes({
                    categories: newCategories,
                    portfolios: newPortfolios,
                  });
                }}
              >
                <Dashicon icon="no" />
              </Button>
            </Tooltip>
          </PanelRow>
        ))}

        <div className="addItem mt15">
          <Button
            label={__("Add New Category", "portfolio-block")}
            onClick={() => setAttributes({ categories: [...categories, ""] })}
          >
            <Dashicon icon="plus" />
            {__("Add New Category", "portfolio-block")}
          </Button>
        </div>
      </PanelBody>

      <PanelBody
        className="bPlPanelBody addRemoveItems editItem"
        title={__("Add or Remove Portfolio", "portfolio-block")}
        initialOpen={false}

      >
        {null !== activeIndex && (
          <>
            <h3 className="bplItemTitle">
              {sprintf(
                /* translators: %d: Portfolio item number. */
                __("Portfolio No %d:", "portfolio-block"),
                activeIndex + 1,
              )}
            </h3>

            <Label>{__("Image:", "portfolio-block")}</Label>
            <InlineDetailMediaUpload
              // The old remote sample image shows as an empty field, so its
              // preview requests nothing from placehold.co (see utils/placeholder.js).
              value={isLegacyPlaceholder(image?.url) ? { ...image, url: "" } : image}
              onChange={(val) => updatePortfolio("image", val)}
              placeholder={__("Enter Image URL", "portfolio-block")}
            />

            {theme === "masonryGrid" && (
              <SelectControl
                className="mt15"
                label={__("Image Height:", "portfolio-block")}
                labelPosition="left"
                value={height}
                options={heightOptions}
                onChange={(val) => updatePortfolio("height", val)}
              />
            )}

            <Label className="mt15">{__("Title:", "portfolio-block")}</Label>
            <TextControl
              value={title}
              onChange={(val) => updatePortfolio("title", val)}
            />


            <Label className="mt15">{__("Link:", "portfolio-block")}</Label>
            <TextControl
              value={link}
              onChange={(val) => updatePortfolio("link", val)}
            />

            <Label>{__("Select Categories:", "portfolio-block")}</Label>
            {categories.map((cat) => {
              const isInc = cats.includes(cat);

              return (
                <CheckboxControl
                  label={cat}
                  key={cat}
                  checked={isInc}
                  onChange={(val) => {
                    updatePortfolio(
                      "cats",
                      val ? [...cats, cat] : cats.filter((id) => id !== cat),
                    );
                  }}
                />
              );
            })}


            <PanelRow className="itemAction mt15 mb15">
              {1 < portfolios?.length && (
                <Button
                  className="removeItem"
                  label={__("Remove", "portfolio-block")}
                  onClick={removePortfolio}
                >
                  <Dashicon icon="no" />
                  {__("Remove", "portfolio-block")}
                </Button>
              )}

              <Button
                className="duplicateItem"
                label={__("Duplicate", "portfolio-block")}
                onClick={duplicatePortfolio}
              >
                {gearIcon}
                {__("Duplicate", "portfolio-block")}
              </Button>
            </PanelRow>
          </>
        )}

        <div className="addItem">
          <Button
            label={__("Add New Portfolio", "portfolio-block")}
            onClick={addPortfolio}
          >
            <Dashicon icon="plus" />
            {__("Add New Portfolio", "portfolio-block")}
          </Button>
        </div>
      </PanelBody>
      <PanelBody
        className="bPlPanelBody"
        title={__("Layout Settings", "portfolio-block")}
        initialOpen={false}
      >
        <PanelRow>
          <Label className="mb5">{__("Columns:", "portfolio-block")}</Label>
          <Device />
        </PanelRow>
        <RangeControl
          value={columns[device]}
          onChange={(val) => {
            setAttributes({ columns: { ...columns, [device]: val } });
          }}
          min={1}
          max={6}
          step={1}
          beforeIcon="grid-view"
        />

        <NumberControl
          className="mt15"
          label={__("Column Gap (px):", "portfolio-block")}
          labelPosition="left"
          min={0}
          value={columnGap}
          onChange={(val) => setAttributes({ columnGap: toGap(val) })}
        />

        <NumberControl
          className="mt15"
          label={__("Row Gap (px):", "portfolio-block")}
          labelPosition="left"
          min={0}
          value={rowGap}
          onChange={(val) => setAttributes({ rowGap: toGap(val) })}
        />
      </PanelBody>
      <PanelBody
        className="bPlPanelBody"
        title={__("Link Settings", "portfolio-block")}
        initialOpen={false}
      >
        {theme !== "default" && (
          <TextControl
            labelPosition="left"
            className="mt15"
            label={__("Text:", "portfolio-block")}
            value={linkSettings?.text}
            onChange={(v) =>
              setAttributes({
                portfolioBlock: updateData(
                  portfolioBlock,
                  v,
                  "linkSettings",
                  "text",
                ),
              })
            }
          />
        )}
        <ToggleControl
          className="mt15"
          label={__("Open links in new tab", "portfolio-block")}
          checked={linkSettings?.openInNewTab}
          onChange={(v) =>
            setAttributes({
              portfolioBlock: updateData(
                portfolioBlock,
                v,
                "linkSettings",
                "openInNewTab",
              ),
            })
          }
        />
      </PanelBody>

    </>
  );
};

export default General;
