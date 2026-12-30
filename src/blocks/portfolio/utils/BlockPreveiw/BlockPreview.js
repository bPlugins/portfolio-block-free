import { ToolbarButton, ToolbarGroup } from "@wordpress/components";
import "./style.scss";

/** The layout buttons in the block toolbar. */
const BlockPreview = ({ options, value, onChange }) => (
  <ToolbarGroup className="bPlBlockPreviewWrapper">
    {options?.map((theme) => (
      <ToolbarButton
        key={theme.value}
        className={`bPl-previewBtn ${value === theme.value ? "bPl-activeBtn" : ""}`}
        aria-pressed={value === theme.value}
        onClick={() => onChange(theme.value)}
      >
        <span className="bplOpacity75">{theme.label}</span>
      </ToolbarButton>
    ))}
  </ToolbarGroup>
);

export default BlockPreview;
