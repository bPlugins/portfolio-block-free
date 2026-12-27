import { __ } from "@wordpress/i18n";

import {
  beforeAfter,
  carousel3d,
  caseFile,
  caseStudy,
  clientProofing,
  developerPortfolio,
  dynamicPortfolio,
  fashionPortfolio,
  horizontalPortfolio,
  interactivePortfolio,
  leadForm,
  marketingPortfolio,
  photographyPortfolio,
  pinterestPortfolio,
  portfolioIcon,
  portfolioStudio,
  projectShowcase,
  resumeBuilder,
  slidePortfolio,
  videoPortfolio,
  videoShowreel,
} from "./icons";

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

/**
 * The blocks of the separate Portfolio Block Pro plugin. This plugin does not
 * contain or register them; the Blocks page lists them as information only,
 * with a demo link and no switch, lock or badge (Components/ProBlocks.js).
 */
export const proBlocks = [
  {
    name: "dynamic-portfolio",
    title: __("Dynamic Portfolio", "portfolio-block"),
    icon: dynamicPortfolio,
    demo: "https://bblockswp.com/demo/dynamic-portfolio-block/",
  },
  {
    name: "case-study",
    title: __("Case Study", "portfolio-block"),
    icon: caseStudy,
    demo: "https://bblockswp.com/demo/case-study-portfolio-block/",
  },
  {
    name: "developer-portfolio",
    title: __("Developer Portfolio", "portfolio-block"),
    icon: developerPortfolio,
    demo: "https://bblockswp.com/demo/developer-portfolio/",
  },
  {
    name: "fashion-portfolio",
    title: __("Fashion Portfolio", "portfolio-block"),
    icon: fashionPortfolio,
    demo: "https://bblockswp.com/demo/fashion-portfolio/",
  },
  {
    name: "marketing-portfolio",
    title: __("Marketing Portfolio", "portfolio-block"),
    icon: marketingPortfolio,
    demo: "https://bblockswp.com/demo/marketing-portfolio/",
  },
  {
    name: "photography-portfolio",
    title: __("Photography Portfolio", "portfolio-block"),
    icon: photographyPortfolio,
    demo: "https://bblockswp.com/demo/photography-portfolio/",
  },
  {
    name: "resume-builder",
    title: __("Resume Builder", "portfolio-block"),
    icon: resumeBuilder,
    demo: "https://bblockswp.com/demo/resume-builder/",
  },
  {
    name: "before-after",
    title: __("Before After", "portfolio-block"),
    icon: beforeAfter,
    demo: "https://bblockswp.com/demo/before-after-portfolio-block/",
  },
  {
    name: "video-showreel",
    title: __("Video Showreel", "portfolio-block"),
    icon: videoShowreel,
    demo: "https://bblockswp.com/demo/video-showreel-portfolio-block/",
  },
  {
    name: "carousel-3d",
    title: __("3D Carousel Portfolio", "portfolio-block"),
    icon: carousel3d,
    demo: "https://bblockswp.com/demo/3d-carousel-portfolio-block/",
  },
  {
    name: "video-portfolio",
    title: __("Video Portfolio", "portfolio-block"),
    icon: videoPortfolio,
    demo: "https://bblockswp.com/demo/video-portfolio-block/",
  },
  {
    name: "client-proofing",
    title: __("Client Proofing", "portfolio-block"),
    icon: clientProofing,
    demo: "https://bblockswp.com/demo/client-proofing-portfolio-block/",
  },
  {
    name: "interactive-portfolio",
    title: __("Interactive Portfolio", "portfolio-block"),
    icon: interactivePortfolio,
    demo: "https://bblockswp.com/demo/interactive-portfolio/",
  },
  {
    name: "horizontal-portfolio",
    title: __("Horizontal Portfolio", "portfolio-block"),
    icon: horizontalPortfolio,
    demo: "https://bblockswp.com/demo/horizontal-portfolio/",
  },
  {
    name: "slide-portfolio",
    title: __("Slide Portfolio", "portfolio-block"),
    icon: slidePortfolio,
    demo: "https://bblockswp.com/demo/slide-portfolio/",
  },
  {
    name: "pinterest-portfolio",
    title: __("Pinterest Portfolio", "portfolio-block"),
    icon: pinterestPortfolio,
    demo: "https://bblockswp.com/demo/pinterest-portfolio/",
  },
  {
    name: "portfolio-studio",
    title: __("Portfolio Studio", "portfolio-block"),
    icon: portfolioStudio,
    demo: "https://bblockswp.com/demo/portfolio-studio/",
  },
  {
    name: "case-file",
    title: __("Case File", "portfolio-block"),
    icon: caseFile,
    demo: "https://bblockswp.com/demo/case-file-split-portfolio-template/",
  },
  {
    name: "lead-form",
    title: __("Lead Form", "portfolio-block"),
    icon: leadForm,
    demo: "https://bblockswp.com/demo/lead-form-portfolio-block/",
  },
  {
    name: "project-showcase",
    title: __("Project Showcase", "portfolio-block"),
    icon: projectShowcase,
    demo: "https://bblockswp.com/demo/portfolio-block-project-showcase/",
  },
];
