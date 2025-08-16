import React from "react";
import "./Tag.css";

const Tag = ({ name, selectTag, selected }) => {
  const tagStyle = {
    HTML: {
      backgroundColor: "#fda821",
    },
    CSS: {
      backgroundColor: "#156af4ff",
    },
    JavaScript: {
      backgroundColor: "#f41877ff",
    },
    REACT: {
      backgroundColor: "#4cdafc",
    },
    default: {
      backgroundColor: "#f9f9f9",
    },
  };
  return (
    <button
      type="button"
      className="tag"
      style={selected ? tagStyle[name] : tagStyle.default}
      onClick={() => selectTag(name)}
    >
      {name}
    </button>
  );
};

export default Tag;
