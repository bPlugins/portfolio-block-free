import { __ } from "@wordpress/i18n";

import {
  PanelBody,
  PanelRow,
  SelectControl,
  __experimentalUnitControl as UnitControl,
  ToggleControl,
} from "@wordpress/components";
import {
  Label,
  Background,
  ColorControl,
  ColorsControl,
  Device,
  BoxControl,
} from "../../../../../../../../bpl-tools/Components";
import {
  BorderControl,
  SpaceControl,
} from "../../../../../../../../bpl-tools/Components/Deprecated";
import {
  pxUnit,
  perUnit,
  emUnit,
  remUnit,
} from "../../../../../../../../bpl-tools/utils/options";

import { titleStyles } from "../../../../utils/options";
import { updateData } from "../../../../../../../../bpl-tools/utils/functions";

const Style = ({ attributes, setAttributes, device, setIsTitleEdit }) => {
  const {
    background,
    padding,
    border,
    filterBtnColors,
    filterBtnHoverColors,
    itemHeight,
    isLink,
    titleStyle,
    titleBG,
    titleColor,
    theme,
    portfolioStyles,
  } = attributes;

  const { filter, item, content } = portfolioStyles;
  const { categoryText, linkText = {}, icon = {} } = content;

  return (
    <>
      <PanelBody
        initialOpen={true}
        className="bPlPanelBody"
        title={__("Portfolio", "portfolio-block")}
      >
        <Background
          label={__("Background:", "portfolio-block")}
          value={background}
          onChange={(val) => setAttributes({ background: val })}
        />

        <SpaceControl
          className="mt15"
          label={__("Padding:", "portfolio-block")}
          value={padding}
          onChange={(val) => setAttributes({ padding: val })}
        />

        <BorderControl
          className="mt15"
          label={__("Border:", "portfolio-block")}
          value={border}
          onChange={(val) => setAttributes({ border: val })}
        />
      </PanelBody>

      <PanelBody
        className="bPlPanelBody"
        title={__("Filter/Categories", "portfolio-block")}
        initialOpen={false}
      >
        <PanelRow>
          <Label className="m0">{__("Padding:", "portfolio-block")}</Label>
          <Device className="mb0" />
        </PanelRow>

        <BoxControl
          values={filter?.padding?.[device]}
          onChange={(v) =>
            setAttributes({
              portfolioStyles: updateData(
                portfolioStyles,
                v,
                "filter",
                "padding",
                device,
              ),
            })
          }
        />

        <PanelRow className="mt10">
          <Label className="m0">{__("Margin:", "portfolio-block")}</Label>
          <Device />
        </PanelRow>
        <BoxControl
          values={filter?.margin?.[device]}
          onChange={(v) =>
            setAttributes({
              portfolioStyles: updateData(
                portfolioStyles,
                v,
                "filter",
                "margin",
                device,
              ),
            })
          }
        />

        <ColorsControl
          label={__("Button Colors", "portfolio-block")}
          value={filterBtnColors}
          onChange={(val) => setAttributes({ filterBtnColors: val })}
        />

        <ColorsControl
          label={__("Button Hover/Active Colors", "portfolio-block")}
          value={filterBtnHoverColors}
          onChange={(val) => setAttributes({ filterBtnHoverColors: val })}
        />
      </PanelBody>

      <PanelBody
        className="bPlPanelBody"
        title={__("Item", "portfolio-block")}
        initialOpen={false}
      >
        {theme === "cardHover" && (
          <Background
            isImage={false}
            label={__("Background:", "portfolio-block")}
            value={item?.background}
            onChange={(v) =>
              setAttributes({
                portfolioStyles: updateData(
                  portfolioStyles,
                  v,
                  "item",
                  "background",
                ),
              })
            }
          />
        )}

        {theme !== "masonryGrid" && theme !== "cardHover" && (
          <>
            <UnitControl
              className="mt15"
              label={__("Height:", "portfolio-block")}
              labelPosition="left"
              value={itemHeight}
              onChange={(val) => setAttributes({ itemHeight: val })}
              units={[pxUnit(), perUnit(), emUnit(), remUnit()]}
            />

            <ToggleControl
              className="mt15"
              label={__("Enable Link in preview", "portfolio-block")}
              checked={isLink}
              onChange={(val) => setAttributes({ isLink: val })}
            />
          </>
        )}
      </PanelBody>

      <PanelBody
        className="bPlPanelBody"
        title={__("Title", "portfolio-block")}
        initialOpen={false}
        onToggle={(e) => setIsTitleEdit(e)}
      >
        {theme !== "masonryGrid" && theme !== "cardHover" && (
          <>
            <PanelRow>
              <Label className="">
                {__("Title Styles:", "portfolio-block")}
              </Label>

              <SelectControl
                value={titleStyle}
                onChange={(val) =>
                  setAttributes({
                    titleStyle: val,
                    titleBG:
                      "overlayTop" === val
                        ? {
                            type: "gradient",
                            gradient:
                              "linear-gradient(0deg, #0000 30%, #000000d9)",
                          }
                        : "overlayBottom" === val
                        ? {
                            type: "gradient",
                            gradient:
                              "linear-gradient(180deg, #0000 30%, #000000d9)",
                          }
                        : { type: "solid", color: "#0006" },
                  })
                }
                options={titleStyles}
              />
            </PanelRow>

            <Background
              label={__("Background Overlay:", "portfolio-block")}
              value={titleBG}
              onChange={(val) => setAttributes({ titleBG: val })}
              isImage={false}
            />
          </>
        )}

        <ColorControl
          label={__("Color:", "portfolio-block")}
          value={titleColor}
          onChange={(val) => setAttributes({ titleColor: val })}
        />
      </PanelBody>

      {(theme === "masonryGrid" || theme === "cardHover") && (
        <>
          <PanelBody
            className="bPlPanelBody"
            title={__("Category Text", "portfolio-block")}
            initialOpen={false}
            onToggle={(e) => setIsTitleEdit(e)}
          >
            <ColorControl
              label={__("Color:", "portfolio-block")}
              value={categoryText.color}
              onChange={(v) =>
                setAttributes({
                  portfolioStyles: updateData(
                    portfolioStyles,
                    v,
                    "content",
                    "categoryText",
                    "color",
                  ),
                })
              }
            />
          </PanelBody>

          <PanelBody
            className="bPlPanelBody"
            title={__("Link", "portfolio-block")}
            initialOpen={false}
            onToggle={(e) => setIsTitleEdit(e)}
          >
            <ColorControl
              label={__("Color:", "portfolio-block")}
              value={linkText.color}
              onChange={(v) =>
                setAttributes({
                  portfolioStyles: updateData(
                    portfolioStyles,
                    v,
                    "content",
                    "linkText",
                    "color",
                  ),
                })
              }
            />
          </PanelBody>

          {theme === "cardHover" && (
            <PanelBody
              className="bPlPanelBody"
              title={__("Icon", "portfolio-block")}
              initialOpen={false}
            >
              <ColorsControl
                label={__("Colors:", "portfolio-block")}
                value={icon.colors}
                onChange={(v) =>
                  setAttributes({
                    portfolioStyles: updateData(
                      portfolioStyles,
                      v,
                      "content",
                      "icon",
                      "colors",
                    ),
                  })
                }
              />
              <ColorsControl
                label={__("Hover Colors:", "portfolio-block")}
                value={icon.hoverColors}
                onChange={(v) =>
                  setAttributes({
                    portfolioStyles: updateData(
                      portfolioStyles,
                      v,
                      "content",
                      "icon",
                      "hoverColors",
                    ),
                  })
                }
              />
            </PanelBody>
          )}
        </>
      )}
    </>
  );
};

export default Style;
