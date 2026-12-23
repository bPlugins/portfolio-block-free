import { __ } from "@wordpress/i18n";

import { portfolioIcon } from "./icons";

const siteURL = "https://bplugins.com";
const docsURL = `${siteURL}/docs`;

// The blocks this plugin registers, for the dashboard's block manager
// (bpl-tools Admin/Blocks/Free). The free plugin has one block, and it is
// required, so it is listed without an off switch.
export default [
  {
    name: `portfolio`,
    title: __("Portfolio", "portfolio-block"),
    icon: portfolioIcon,
    demo: "https://bblockswp.com/demo/portfolio-block-all-demos/",
    docs: `${docsURL}/portfolio-block/`,
    required: true,
    status: "published",
  },
];
