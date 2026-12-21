import { __ } from "@wordpress/i18n";

export const titleStyles = [
  { label: __("Overlay Top", "portfolio-block"), value: "overlayTop" },
  { label: __("Overlay Center", "portfolio-block"), value: "overlayCenter" },
  { label: __("Overlay Bottom", "portfolio-block"), value: "overlayBottom" },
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
    label: __("gradient-blue-cyan", "portfolio-block"),
  },
  {
    value: "gradient-amber-orange",
    label: __("gradient-amber-orange", "portfolio-block"),
  },
  {
    value: "gradient-green-emerald",
    label: __("gradient-green-emerald", "portfolio-block"),
  },
  {
    value: "gradient-violet-fuchsia",
    label: __("gradient-violet-fuchsia", "portfolio-block"),
  },
  {
    value: "gradient-rose-pink",
    label: __("gradient-rose-pink", "portfolio-block"),
  },
  {
    value: "gradient-slate-zinc",
    label: __("gradient-slate-zinc", "portfolio-block"),
  },
];

export const themeOptions = [
  { value: "default", label: __("Default", "portfolio-block") },
  { value: "masonryGrid", label: __("Masonry Grid", "portfolio-block") },
  { value: "cardHover", label: __("Card Hover", "portfolio-block") },
];

export const previewOptions = [
  {
    label: "Default",
    value: "default",
    img: "",
    height: "auto",
    width: "160px",
  },
  {
    label: "Masonry Grid",
    value: "masonryGrid",
    img: "",
    height: "auto",
    width: "160px",
  },
  {
    label: "Card Hover",
    value: "cardHover",
    img: "",
    height: "auto",
    width: "160px",
  },
];
