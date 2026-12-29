import { __ } from "@wordpress/i18n";

import {
  PanelBody,
  PanelRow,
  SelectControl,
  __experimentalUnitControl as UnitControl,
  ToggleControl,
  BorderBoxControl as StableBorderBoxControl,
  __experimentalBorderBoxControl as ExperimentalBorderBoxControl,
} from "@wordpress/components";
import {
  Label,
  Background,
  ColorControl,
  ColorsControl,
  Device,
  BoxControl,
  BButtonGroup,
  ShadowControl,
  Typography,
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

import {
  filterPositions,
  filterTypes,
  itemHoverEffects,
  titleStyles,
} from "../../../../utils/options";
import { updateData } from "../../../../../../../../bpl-tools/utils/functions";

// WordPress versions differ in which of the two names they have.
const BorderBoxControl = StableBorderBoxControl || ExperimentalBorderBoxControl;

const radiusUnits = [pxUnit(), perUnit(), emUnit(), remUnit()];

const Style = ({ attributes, setAttributes, device, setIsTitleEdit }) => {
  const {
    background,
    padding,
    border,
    filterBtnTypo,
    filterBtnColors,
    filterBtnHoverColors,
    itemHeight,
    itemHoverEffect,
    isLink,
    titleStyle,
    titleBG,
    titleTypo,
    titleColor,
    theme,
    portfolioStyles,
  } = attributes;

  const { filter, item, content } = portfolioStyles;
  const { categoryText, linkText = {}, icon = {} } = content;

  // Saves one value of portfolioStyles, found by its path.
  const setStyle = (value, ...path) =>
    setAttributes({
      portfolioStyles: updateData(portfolioStyles, value, ...path),
    });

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
          <Label className="m0">{__("Type:", "portfolio-block")}</Label>
          <Device className="mb0" />
        </PanelRow>
        <SelectControl
          aria-label={__("Filter type", "portfolio-block")}
          value={filter?.type?.[device] || "button"}
          options={filterTypes}
          onChange={(v) => setStyle(v, "filter", "type", device)}
        />

        <BButtonGroup
          label={__("Position:", "portfolio-block")}
          options={filterPositions}
          value={filter?.position}
          onChange={(v) => setStyle(v, "filter", "position")}
          inactiveColor="#555"
          fontWeight={500}
        />

        <PanelRow className="mt10">
          <Label className="m0">{__("Gap:", "portfolio-block")}</Label>
          <Device className="mb0" />
        </PanelRow>
        <UnitControl
          aria-label={__("Filter gap", "portfolio-block")}
          value={filter?.gap?.[device]}
          onChange={(v) => setStyle(v, "filter", "gap", device)}
          units={radiusUnits}
        />

        <PanelRow className="mt10">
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

        <div className="mt10">
          <BorderBoxControl
            label={__("Border:", "portfolio-block")}
            value={filter?.borders}
            onChange={(v) => setStyle(v, "filter", "borders")}
          />
        </div>

        <PanelRow className="mt10">
          <Label className="m0">{__("Button Padding:", "portfolio-block")}</Label>
          <Device />
        </PanelRow>
        <BoxControl
          values={filter?.btnPadding?.[device]}
          onChange={(v) => setStyle(v, "filter", "btnPadding", device)}
        />

        <UnitControl
          className="mt15"
          label={__("Button Radius:", "portfolio-block")}
          labelPosition="left"
          value={filter?.btnRadius}
          onChange={(v) => setStyle(v, "filter", "btnRadius")}
          units={radiusUnits}
        />

        <Typography
          label={__("Button Typography:", "portfolio-block")}
          value={filterBtnTypo || {}}
          onChange={(val) => setAttributes({ filterBtnTypo: val })}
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

        {theme === "cardHover" && (
          <ShadowControl
            className="mt10"
            label={__("Shadow:", "portfolio-block")}
            value={item?.shadow}
            onChange={(v) => setStyle(v, "item", "shadow")}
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

            <SelectControl
              className="mt15"
              label={__("Hover Effect:", "portfolio-block")}
              labelPosition="left"
              value={itemHoverEffect}
              options={itemHoverEffects}
              onChange={(val) => setAttributes({ itemHoverEffect: val })}
            />

            <ToggleControl
              className="mt15"
              label={__("Enable Link in preview", "portfolio-block")}
              checked={isLink}
              onChange={(val) => setAttributes({ isLink: val })}
            />
          </>
        )}

        <UnitControl
          className="mt15"
          label={__("Border Radius:", "portfolio-block")}
          labelPosition="left"
          value={item?.borderRadius}
          onChange={(v) => setStyle(v, "item", "borderRadius")}
          units={radiusUnits}
        />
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

        <Typography
          label={__("Typography:", "portfolio-block")}
          value={titleTypo || {}}
          onChange={(val) => setAttributes({ titleTypo: val })}
        />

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
            <Typography
              label={__("Typography:", "portfolio-block")}
              value={categoryText?.typo || {}}
              onChange={(v) => setStyle(v, "content", "categoryText", "typo")}
            />

            <ColorControl
              label={__("Color:", "portfolio-block")}
              value={categoryText?.color}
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
            <Typography
              label={__("Typography:", "portfolio-block")}
              value={linkText?.typo || {}}
              onChange={(v) => setStyle(v, "content", "linkText", "typo")}
            />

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
              <BorderBoxControl
                label={__("Border:", "portfolio-block")}
                value={icon?.border}
                onChange={(v) => setStyle(v, "content", "icon", "border")}
              />

              <UnitControl
                className="mt15"
                label={__("Border Radius:", "portfolio-block")}
                labelPosition="left"
                value={icon?.radius}
                onChange={(v) => setStyle(v, "content", "icon", "radius")}
                units={radiusUnits}
              />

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
