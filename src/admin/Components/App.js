import {
  HashRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// No plan flag, Pro ad panel, Pro badge or Pro modal in this bundle
// (WordPress.org guideline 5).
import Welcome from "./Welcome";
import BlocksPage from "./BlocksPage";
import Demos from "./Demos";
// PricingBase and FeatureCompareBase take the plan data from the plugin
// (productInfo), so the dashboard makes no request to api.bplugins.com. Our
// Plugins uses the list bundled in bpl-tools, so it makes no request either.
import PricingBase from "../../../../bpl-tools/Admin/Pricing/Base";
import FeatureCompareBase from "../../../../bpl-tools/Admin/FeatureCompare/Base";
import OurPlugins from "../../../../bpl-tools/Admin/OurPlugins";
import Settings from "../../../../bpl-tools/Admin/Settings";

import Layout from "./Layout";
import GoogleFontsSetting from "./GoogleFontsSetting";
import { demoInfo, pricingInfo, productInfo, settingsInfo, welcomeInfo } from "../utils/data";
import blocks from "../utils/blocks";
import useBlocksSettings from "../utils/useBlocksSettings";

// The plugins of bpl-tools' list that WordPress.org still offers. The others are
// closed there, so their Install button would fail.
const ourPlugins = [
  "3d-viewer",
  "html5-video-player",
  "pdf-poster",
  "advance-custom-html",
  "document-emberdder",
  "b-carousel-block",
  "embed-lottie-player",
];

const App = (props) => {
  const { action, nonce, adminUrl } = props;

  const { data, internalStatus, saveToBackend } = useBlocksSettings(
    action,
    nonce,
  );

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout {...props} />}>
          <Route index element={<Welcome {...props} {...welcomeInfo(adminUrl)} />} />

          <Route
            path="welcome"
            element={<Welcome {...props} {...welcomeInfo(adminUrl)} />}
          />
          <Route
            path="blocks"
            element={
              <BlocksPage
                disabledBlocks={data}
                onChange={saveToBackend}
                allBlocks={blocks}
                status={internalStatus}
              />
            }
          />
          <Route
            path="demos"
            element={<Demos demoInfo={demoInfo} {...props} />}
          />

          <Route
            path="pricing"
            element={
              <PricingBase pricingInfo={pricingInfo} options={{}} {...props} product={productInfo} />
            }
          />

          <Route
            path="feature-comparison"
            element={<FeatureCompareBase plans={["free", "pro"]} {...props} product={productInfo} />}
          />

          <Route path="our-plugins" element={<OurPlugins {...props} slugs={ourPlugins} />} />

          <Route
            path="settings"
            element={
              <Settings {...props} {...settingsInfo}>
                <GoogleFontsSetting {...props} />
              </Settings>
            }
          />

          <Route path="*" element={<Navigate to="/welcome" replace />} />
        </Route>
      </Routes>
    </Router>
  );
};
export default App;
