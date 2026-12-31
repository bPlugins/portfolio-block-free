import { useMemo, useState } from "react";
import { useBlockProps } from "@wordpress/block-editor";
import { withSelect } from "@wordpress/data";

import Settings from "./Settings/Settings";

import Theme from "../Common/theme/theme";
import Style from "../Common/Style";
import usableAttributes from "../../utils/usableAttributes";
import FrontShortCode from "../../../../shortcode/FrontShortCode";
import { setGoogleFonts } from "../../../../../../bpl-tools/utils/googleFonts";

/*
 * Google Fonts load only after an administrator turns them on in Portfolio >
 * Help & Demos > Settings. Both values are printed by PortfolioBlock\Init before this
 * script; the settings URL is empty for anyone who cannot change the setting.
 */
setGoogleFonts({
  enabled: true === window.portfolioBlockData?.googleFonts,
  settingsUrl: window.portfolioBlockData?.googleFontsUrl || "",
});

const Edit = (props) => {
  const { setAttributes, clientId, device, postType, postId } = props;

  // A value damaged by hand must not stop the editor from showing the block.
  const attributes = useMemo(
    () => usableAttributes(props.attributes, true),
    [props.attributes]
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [isTitleEdit, setIsTitleEdit] = useState(false);

  const id = `block-${clientId}`;

  return (
    <>
      <Settings
        clientId={clientId}
        device={device}
        attributes={attributes}
        setAttributes={setAttributes}
        activeIndex={activeIndex}
        setActiveIndex={setActiveIndex}
        setIsTitleEdit={setIsTitleEdit}
      />

      <div {...useBlockProps({ id })}>
        <Style
          attributes={attributes}
          id={id}
          device={device}
          isTitleEdit={isTitleEdit}
        />

        {postType == "pfb" && (
          <FrontShortCode shortCode={`[pfb id=${postId}]`} />
        )}

        <Theme
          device={device}
          isEditor={true}
          attributes={attributes}
          id={id}
          isTitleEdit={isTitleEdit}
          activeIndex={activeIndex}
          setActiveIndex={setActiveIndex}
          setIsTitleEdit={setIsTitleEdit}
        />
      </div>
    </>
  );
};
export default withSelect((select) => {
  // The Widgets screen has no "core/editor" store: no post, no device preview.
  const editor = select("core/editor");

  return {
    device: editor?.getDeviceType?.()?.toLowerCase() || "desktop",
    postType: editor?.getCurrentPostType?.(),
    postId: editor?.getCurrentPostId?.(),
  };
})(Edit);
