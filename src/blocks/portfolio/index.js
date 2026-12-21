import { registerBlockType } from "@wordpress/blocks";

// The shared control styles. Imported here because webpack.config.js marks
// bpl-tools/Components/index.js side-effect free, which drops the barrel's own
// `import './style.scss'`.
import "../../../../bpl-tools/Components/style.scss";
import "./editor.scss";
import metadata from "./block.json";
import Edit from "./Components/Backend/Edit";
import { portfolioIcon } from "../../admin/utils/icons";

registerBlockType(metadata, {
        icon: portfolioIcon,

  // Build in Functions
  edit: Edit,

  save: () => null,
});
