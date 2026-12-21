import CardHover from "./CardHover";
import MasonryGrid from "./MasonryGrid";
import Portfolio from "./Portfolio";

// Any other saved theme value (one this build does not ship) renders as the
// Default theme.
const Theme = ({
  device,
  isEditor,
  attributes,
  id,
  isTitleEdit,
  activeIndex,
  setActiveIndex,
}) => {
  const { theme } = attributes;
  const props = {
    device,
    isEditor,
    attributes,
    id,
    isTitleEdit,
    activeIndex,
    setActiveIndex,
  };

  switch (theme) {
    case "masonryGrid":
      return <MasonryGrid {...props} />;
    case "cardHover":
      return <CardHover {...props} />;
    default:
      return <Portfolio {...props} />;
  }
};

export default Theme;
