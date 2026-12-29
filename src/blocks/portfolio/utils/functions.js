import { produce } from "immer";

import { defaultLinkText } from "./linkText";

export const themeSwitch = (theme = "", attributes) =>
  produce(attributes, (draft) => {
    draft["theme"] = theme;

    switch (theme) {
      case "masonryGrid":
        draft["align"] = "wide";
        draft["columns"] = { desktop: 3, tablet: 2, mobile: 1 };
        draft["columnGap"] = 24;
        draft["rowGap"] = 24;
        draft["background"] = { color: "" };
        draft["padding"] = { vertical: "10px", horizontal: "10px" };
        draft["border"] = { radius: "5px" };

        draft["itemHeight"] = "";
        draft["itemHoverEffect"] = "zoomIn";
        draft["isLink"] = true;
        draft["titleStyle"] = "overlayCenter";
        draft["titleBG"] = { color: "#0006" };
        draft["titleTypo"] = {
          fontSize: { desktop: "1.5rem", tablet: "", mobile: "" },
          fontWeight: 700,
        };
        draft["titleColor"] = "#fff";
        draft["portfolioBlock"]["linkSettings"] = {
          openInNewTab: true,
          text: defaultLinkText("viewProject"),
        };

        draft["portfolioStyles"]["item"] = {
          background: {
            color: "",
          },
          borderRadius: "1rem",
        };

        draft["portfolioStyles"]["content"]["categoryText"] = {
          typo: {
            fontSize: {
              desktop: "0.875rem",
              tablet: "",
              mobile: "",
            },
            fontWeight: 500,
          },
          color: "rgba(255, 255, 255, 0.8)",
        };
        draft["portfolioStyles"]["content"]["description"] = {
          typo: {
            fontSize: {
              desktop: "",
              tablet: "",
              mobile: "",
            },
          },
          color: "",
        };
        draft["portfolioStyles"]["content"]["linkText"] = {
          typo: {
            fontSize: {
              desktop: "",
              tablet: "",
              mobile: "",
            },
            fontWeight: 500,
          },
          color: "#fff",
          colors: {
            color: "",
            bg: "",
          },
          hoverColors: {
            color: "",
            bg: "",
          },
        };

        break;
      case "cardHover":
        draft["align"] = "wide";

        draft["columns"] = { desktop: 3, tablet: 2, mobile: 1 };
        draft["columnGap"] = 32;
        draft["rowGap"] = 32;
        draft["background"] = { color: "" };
        draft["padding"] = { vertical: "10px", horizontal: "10px" };
        draft["border"] = { radius: "5px" };

        draft["itemHeight"] = "";
        draft["itemHoverEffect"] = "zoomIn";
        draft["isLink"] = true;
        draft["titleStyle"] = "overlayCenter";
        draft["titleBG"] = { color: "#0006" };
        draft["titleTypo"] = {
          fontSize: { desktop: "1.5rem", tablet: "", mobile: "" },
          fontWeight: 700,
        };
        draft["titleColor"] = "#111827";
        draft["portfolioBlock"]["linkSettings"] = {
          openInNewTab: true,
          text: defaultLinkText("explore"),
        };

        draft["portfolioStyles"]["item"] = {
          background: {
            color: "#fff",
          },
          borderRadius: "1.5rem",

          shadow: [
            {
              blur: "6px",
              color: "#0000001a",
              hOffset: "0px",
              isInset: false,
              spreed: "",
              vOffset: "4px",
            },
          ],
          hoveShadow: [
            {
              blur: "20px",
              color: "#00000026",
              hOffset: "0px",
              isInset: false,
              spreed: "",
              vOffset: "10px",
            },
          ],
        };
        draft["portfolioStyles"]["content"]["categoryText"] = {
          typo: {
            fontSize: {
              desktop: "0.875rem",
              tablet: "",
              mobile: "",
            },
            fontWeight: 600,

            textTransform: "uppercase",
            letterSpace: "0.05em",
          },

          color: "#6b7280",
        };
        draft["portfolioStyles"]["content"]["title"] = {
          typo: {
            fontSize: {
              desktop: "1.5rem",
              tablet: "",
              mobile: "",
            },
            fontWeight: 700,
          },

          color: "#6b7280",
        };
        draft["portfolioStyles"]["content"]["description"] = {
          typo: {
            fontSize: {
              desktop: "",
              tablet: "",
              mobile: "",
            },
          },
          color: "",
        };
        draft["portfolioStyles"]["content"]["linkText"] = {
          typo: {
            fontSize: {
              desktop: "",
              tablet: "",
              mobile: "",
            },
            fontWeight: 600,
          },
          color: "#111827",
          colors: {
            color: "",
            bg: "",
          },
          hoverColors: {
            color: "",
            bg: "",
          },
        };
        draft["portfolioStyles"]["content"]["icon"] = {
          border: { color: "", style: "solid", width: "0px" },
          radius: "50%",

          colors: {
            color: "#fff",
            bg: "#111827",
          },
          hoverColors: {
            color: "#fff",
            bg: "#374151",
          },
        };

        break;
      default:
        draft["align"] = "wide";

        draft["columns"] = { desktop: 3, tablet: 2, mobile: 1 };
        draft["columnGap"] = 10;
        draft["rowGap"] = 10;
        draft["background"] = { color: "" };
        draft["padding"] = { vertical: "10px", horizontal: "10px" };
        draft["border"] = { radius: "5px" };

        draft["itemHeight"] = "200px";
        draft["itemHoverEffect"] = "zoomIn";
        draft["isLink"] = true;
        draft["titleStyle"] = "overlayCenter";
        draft["titleBG"] = { color: "#0006" };
        draft["titleTypo"] = {
          fontSize: { desktop: 22, tablet: 20, mobile: 18 },
        };
        draft["titleColor"] = "#fff";
        draft["portfolioBlock"]["linkSettings"] = {
          openInNewTab: true,
          text: defaultLinkText("viewProject"),
        };

        draft["portfolioStyles"]["item"] = {
          background: {
            color: "",
          },
          borderRadius: "0px",
        };
        draft["portfolioStyles"]["content"]["categoryText"] = {
          typo: {
            fontSize: {
              desktop: "0.875rem",
              tablet: "",
              mobile: "",
            },
            fontWeight: 600,

            textTransform: "uppercase",
            letterSpace: "0.05em",
          },
          color: "#6b7280",
        };
        draft["portfolioStyles"]["content"]["description"] = {
          typo: {
            fontSize: {
              desktop: "",
              tablet: "",
              mobile: "",
            },
          },
          color: "",
        };
        draft["portfolioStyles"]["content"]["linkText"] = {
          typo: {
            fontSize: {
              desktop: "",
              tablet: "",
              mobile: "",
            },
          },
          color: "",
          colors: {
            color: "",
            bg: "",
          },
          hoverColors: {
            color: "",
            bg: "",
          },
        };

        break;
    }
  });
