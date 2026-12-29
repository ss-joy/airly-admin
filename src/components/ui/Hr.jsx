import React from "react";

const Hr = ({ marginValue }) => {
  return (
    <hr
      style={{
        margin: marginValue ? marginValue : "20px 0px",
      }}
    />
  );
};

export default Hr;
