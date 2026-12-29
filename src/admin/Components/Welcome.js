import { __ } from "@wordpress/i18n";
import { useMemo } from "@wordpress/element";
import DOMPurify from "dompurify";

import "../../../../bpl-tools/Admin/Welcome/style.scss";

import Overview from "../../../../bpl-tools/Admin/Welcome/Overview/Base";
import GettingStarted from "../../../../bpl-tools/Admin/Welcome/GettingStarted";
import Changelog from "../../../../bpl-tools/Admin/Welcome/Changelog";
import Info from "../../../../bpl-tools/Admin/Welcome/Info";
import { arrowRightIcon } from "../../../../bpl-tools/Admin/utils/icons";

/**
 * The Getting Started tabs with each step's text reduced to plain formatting.
 *
 * bpl-tools prints a step's `body` as HTML and the texts are translatable, so
 * a translation could otherwise put any HTML on this page.
 */
const safeTabs = (tabs = []) =>
  tabs.map((tab) => ({
    ...tab,
    steps: (tab.steps || []).map((step) => ({
      ...step,
      body: DOMPurify.sanitize(step.body || "", {
        ALLOWED_TAGS: ["strong", "b", "em", "i", "code", "br"],
        ALLOWED_ATTR: [],
        ALLOW_DATA_ATTR: false,
        ALLOW_ARIA_ATTR: false,
      }),
    })),
  }));

/**
 * The dashboard's Welcome page: the shared bpl-tools parts in the layout of
 * bpl-tools/Admin/Welcome/Free.
 *
 * Composed here only for the "Upgrade to Pro" link: Free puts a crown on it,
 * this plugin uses a plain arrow.
 */
const Welcome = (props) => {
  const { gettingStarted, pages, changelogsLimit, changelogsReadMoreLabel } = props;
  const hasTabs = gettingStarted?.tabs?.length > 0;
  const tabs = useMemo(() => safeTabs(gettingStarted?.tabs), [gettingStarted]);

  return (
    <div className="bPlDashboardWelcome">
      <div className={`heroRow ${hasTabs ? "" : "singleCol"}`}>
        <Overview
          {...props}
          planBadge={
            <span className="planBadge isFree">{__("Free Plan", "portfolio-block")}</span>
          }
          upgradeLink={
            <a className="ghostBtn" href="#pricing">
              {__("Upgrade to Pro", "portfolio-block")}
              {arrowRightIcon}
            </a>
          }
        />

        {hasTabs && <GettingStarted {...gettingStarted} tabs={tabs} pages={pages} />}
      </div>

      <div className="contentRow">
        <Changelog {...props} limit={changelogsLimit} loadMoreLabel={changelogsReadMoreLabel} />

        <Info {...props} />
      </div>
    </div>
  );
};

export default Welcome;
