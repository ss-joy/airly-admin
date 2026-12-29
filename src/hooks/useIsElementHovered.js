import { useState } from "react";

export default function useIsElementHovered() {
  const [isElementHovered, setIsElementHovered] = useState(false);
  const handleMouseEnter = () => {
    setIsElementHovered(true);
  };

  const handleMouseLeave = () => {
    setIsElementHovered(false);
  };
  return { handleMouseEnter, handleMouseLeave, isElementHovered };
}
