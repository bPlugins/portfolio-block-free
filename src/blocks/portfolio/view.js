import { createRoot } from "react-dom/client";
import "peekbox/style.css";

import "./style.scss";
import Theme from "./Components/Common/theme/theme";
import Style from "./Components/Common/Style";
import usableAttributes from "./utils/usableAttributes";
import { setGoogleFonts } from "../../../../bpl-tools/utils/googleFonts";

// A chosen Google Font loads only while an administrator has turned Google
// Fonts on; the flag is printed before this script by PortfolioBlock\Init.
setGoogleFonts(true === window.portfolioBlockData?.googleFonts);

document.addEventListener("DOMContentLoaded", () => {
  const portfolioEls = document.querySelectorAll(".wp-block-pfb-portfolio");

  portfolioEls.forEach((portfolioEl) => {
    let attributes;

    // A wrapper with missing or damaged data is skipped, so the other
    // portfolios on the page are still drawn.
    try {
      attributes = usableAttributes(JSON.parse(portfolioEl.dataset.attributes));
    } catch {
      return;
    }

    createRoot(portfolioEl).render(
      <>
        <Style {...{ attributes, id: portfolioEl.id }} />
        <Theme {...{ attributes, id: portfolioEl.id }} isEditor={false} />
      </>
    );

    portfolioEl?.removeAttribute("data-attributes");
  });
});
