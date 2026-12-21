import { createRoot } from "react-dom/client";
import "@fancyapps/ui/dist/fancybox/fancybox.css";

import "./style.scss";
import Theme from "./Components/Common/theme/theme";
import Style from "./Components/Common/Style";
import { setGoogleFonts } from "../../../../bpl-tools/utils/googleFonts";

// A chosen Google Font loads only while an administrator has turned Google
// Fonts on; the flag is printed before this script by PFB\Init.
setGoogleFonts(true === window.pfbGoogleFonts);

document.addEventListener("DOMContentLoaded", () => {
  const portfolioEls = document.querySelectorAll(".wp-block-pfb-portfolio");

  portfolioEls.forEach((portfolioEl) => {
    const attributes = JSON.parse(portfolioEl.dataset.attributes);

    createRoot(portfolioEl).render(
      <>
        <Style {...{ attributes, id: portfolioEl.id }} />
        <Theme {...{ attributes, id: portfolioEl.id }} isEditor={false} />
      </>
    );

    portfolioEl?.removeAttribute("data-attributes");
  });
});
