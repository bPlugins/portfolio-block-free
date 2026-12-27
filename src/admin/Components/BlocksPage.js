import BlockList from "./BlockList";
import ProBlocks from "./ProBlocks";

/**
 * The dashboard's Blocks page: this plugin's own block first, then, as a
 * separate section, the blocks of Portfolio Block Pro for information.
 */
const BlocksPage = (props) => (
  <>
    <BlockList {...props} />

    <ProBlocks />
  </>
);

export default BlocksPage;
