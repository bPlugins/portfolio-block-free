import { __ } from "@wordpress/i18n";

export const titleStyles = [
  { label: __("Overlay Top", "portfolio-block"), value: "overlayTop" },
  { label: __("Overlay Center", "portfolio-block"), value: "overlayCenter" },
  { label: __("Overlay Bottom", "portfolio-block"), value: "overlayBottom" },
];

export const itemHoverEffects = [
  { label: __("Zoom In", "portfolio-block"), value: "zoomIn" },
  { label: __("Zoom Out", "portfolio-block"), value: "zoomOut" },
  { label: __("Rotate In", "portfolio-block"), value: "rotateIn" },
  { label: __("Rotate Out", "portfolio-block"), value: "rotateOut" },
  { label: __("Shine", "portfolio-block"), value: "shine" },
];

export const filterTypes = [
  { label: __("Buttons", "portfolio-block"), value: "button" },
  { label: __("Dropdown", "portfolio-block"), value: "dropdown" },
];

export const filterPositions = [
  { label: __("Left", "portfolio-block"), value: "left" },
  { label: __("Center", "portfolio-block"), value: "center" },
  { label: __("Right", "portfolio-block"), value: "right" },
];

export const generalStyleTabs = [
  { name: "general", title: __("General", "portfolio-block") },
  { name: "style", title: __("Style", "portfolio-block") },
];

export const heightOptions = [
  { value: "short", label: __("Short", "portfolio-block") },
  { value: "medium", label: __("Medium", "portfolio-block") },
  { value: "tall", label: __("Tall", "portfolio-block") },
];
export const cardHoverColorOption = [
  {
    value: "gradient-blue-cyan",
    label: __("Blue to Cyan", "portfolio-block"),
  },
  {
    value: "gradient-amber-orange",
    label: __("Amber to Orange", "portfolio-block"),
  },
  {
    value: "gradient-green-emerald",
    label: __("Green to Emerald", "portfolio-block"),
  },
  {
    value: "gradient-violet-fuchsia",
    label: __("Violet to Fuchsia", "portfolio-block"),
  },
  {
    value: "gradient-rose-pink",
    label: __("Rose to Pink", "portfolio-block"),
  },
  {
    value: "gradient-slate-zinc",
    label: __("Slate to Zinc", "portfolio-block"),
  },
];

export const themeOptions = [
  { value: "default", label: __("Default", "portfolio-block") },
  { value: "masonryGrid", label: __("Masonry Grid", "portfolio-block") },
  { value: "cardHover", label: __("Card Hover", "portfolio-block") },
];

export const previewOptions = [
  {
    label: __("Default", "portfolio-block"),
    value: "default",
    img: "",
    height: "auto",
    width: "160px",
  },
  {
    label: __("Masonry Grid", "portfolio-block"),
    value: "masonryGrid",
    img: "",
    height: "auto",
    width: "160px",
  },
  {
    label: __("Card Hover", "portfolio-block"),
    value: "cardHover",
    img: "",
    height: "auto",
    width: "160px",
  },
];
