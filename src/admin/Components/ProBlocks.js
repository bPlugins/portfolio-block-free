import { __, sprintf } from "@wordpress/i18n";
import { Link } from "react-router-dom";

import { demoIcon } from "../../../../bpl-tools/utils/icons";
import { proBlocks } from "../utils/blocks";

/**
 * The blocks of Portfolio Block Pro, listed for information.
 *
 * Portfolio Block Pro is a separate plugin; none of these blocks is in this
 * one. So the list has no on/off switch, no lock and no badge, nothing that
 * would read as a locked feature of this plugin (WordPress.org guideline 5):
 * each block shows its icon, its name with "(Pro)" after it, as on the Demos
 * page, and a link to its live demo, and the section ends with one link to the
 * Pricing page.
 *
 * The cards reuse the dashboard's own block card classes (.dashboardBlocks,
 * .block), so the section looks like the list above it.
 */
const ProBlocks = () => (
  <section className="bPlDashboardBlocks portfolio-block-pro-blocks" aria-labelledby="portfolio-block-pro-blocks-title">
    <div className="portfolio-block-pro-blocks-head">
      <h2 id="portfolio-block-pro-blocks-title">{__("Blocks in Portfolio Block Pro", "portfolio-block")}</h2>

      <p>
        {__(
          "Portfolio Block Pro is a separate plugin. These blocks come with it and are not part of this plugin.",
          "portfolio-block",
        )}
      </p>
    </div>

    <div className="dashboardBlocks">
      {proBlocks.map(({ name, title, icon, demo }) => (
        <div key={name} className="block">
          <div className="icon">{icon}</div>

          <div className="name">
            <p className="blockTitle">
              {sprintf(
                /* translators: %s: Name of a demo of the separate Portfolio Block Pro plugin. */
                __("%s (Pro)", "portfolio-block"),
                title,
              )}
            </p>
          </div>

          <a
            className="actionBtn"
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={sprintf(
              /* translators: %s: Name of a block of Portfolio Block Pro. */
              __("%s: live demo (opens in a new tab)", "portfolio-block"),
              title,
            )}
          >
            {demoIcon}
          </a>
        </div>
      ))}
    </div>

    <p className="portfolio-block-pro-blocks-foot">
      <Link to="/pricing">{__("See Pricing", "portfolio-block")}</Link>
    </p>
  </section>
);

export default ProBlocks;
