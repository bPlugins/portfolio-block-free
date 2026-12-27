import { useState } from "react";
import { __ } from "@wordpress/i18n";

import "../../../../bpl-tools/Admin/Blocks/style.scss";

import BlockFree from "../../../../bpl-tools/Admin/Blocks/BlockFree";
import Toast from "../../../../bpl-tools/Admin/Blocks/Toast";
import useBlockToggles from "../../../../bpl-tools/Admin/Blocks/useBlockToggles";
import { closeIcon, searchIcon } from "../../../../bpl-tools/utils/icons";

/**
 * This plugin's own blocks, with search.
 *
 * The layout of bpl-tools/Admin/Blocks/Free without "Activate All" and
 * "Deactivate All": the only block is required, so they changed nothing.
 *
 * A site may still have the block saved as switched off (pfb_disabled_blocks).
 * Its switch then works, so it can be turned on again; once it is on, it is
 * required as usual.
 */
const BlockList = ({ allBlocks = [], disabledBlocks = [], onChange, status }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const { disableBlockName, isSaving, toast, toggle } = useBlockToggles(
    disabledBlocks,
    status,
    onChange,
  );

  const term = searchTerm.toLowerCase();
  const blocks = allBlocks.filter((block) => block.title.toLowerCase().includes(term));

  return (
    <div className="bPlDashboardBlocks">
      {toast && <Toast message={toast.message} type={toast.type} />}

      <div className="blocksTop">
        <h2>{__("All Blocks", "portfolio-block")}</h2>

        <div className="blocksSearch">
          {searchIcon}

          <input
            type="text"
            placeholder={__("Search...", "portfolio-block")}
            aria-label={__("Search blocks", "portfolio-block")}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />

          {searchTerm && <span onClick={() => setSearchTerm("")}>{closeIcon}</span>}
        </div>
      </div>

      {blocks.length ? (
        <div className="blocksContent">
          <div className="dashboardBlocks">
            {blocks.map((block) => (
              <BlockFree
                key={block.name}
                block={{
                  ...block,
                  required: block.required && !disableBlockName.includes(block.name),
                }}
                disableBlockName={disableBlockName}
                handleCheckboxChange={toggle}
                isSaving={isSaving}
              />
            ))}
          </div>
        </div>
      ) : (
        <h3 className="noBlocksFound">
          {__("No blocks found matching your search...", "portfolio-block")}
        </h3>
      )}
    </div>
  );
};

export default BlockList;
