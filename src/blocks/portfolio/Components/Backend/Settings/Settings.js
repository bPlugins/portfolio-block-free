import { BlockControls, InspectorControls } from "@wordpress/block-editor";

import { TabPanel } from "@wordpress/components";

import { generalStyleTabs, previewOptions } from "../../../utils/options";
import General from "./General/General";
import Style from "./Style/Style";
import BlockPreview from "../../../utils/BlockPreveiw/BlockPreview ";
import { themeSwitch } from "../../../utils/functions";
import { tabController } from "../../../../../../../bpl-tools/utils/functions";

const Settings = ({
  attributes,
  setAttributes,
  activeIndex,
  setActiveIndex,
  setIsTitleEdit,
  device,
  clientId,
}) => {
  const { theme } = attributes;

  return (
    <>
      <InspectorControls>
        <TabPanel
          className="bPlTabPanel"
          activeClass="activeTab"
          tabs={generalStyleTabs}
          onSelect={() => tabController()}
        >
          {(tab) => (
            <>
              {"general" === tab.name && (
                <General
                  {...{
                    attributes,
                    setAttributes,
                    device,
                    activeIndex,
                    setActiveIndex,
                    setIsTitleEdit,

                    clientId,
                  }}
                />
              )}

              {"style" === tab.name && (
                <Style
                  {...{
                    attributes,
                    setAttributes,
                    device,
                    activeIndex,
                    setActiveIndex,
                    setIsTitleEdit,

                    clientId,
                  }}
                />
              )}
            </>
          )}
        </TabPanel>
      </InspectorControls>
      <BlockControls>
        <BlockPreview
          options={previewOptions}
          value={theme}
          onChange={(val) => {
            setAttributes(themeSwitch(val, attributes));
          }}
        />
      </BlockControls>
    </>
  );
};
export default Settings;
