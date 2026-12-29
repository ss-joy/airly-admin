import React from "react";
import styles from "./ResponseContainer.module.css";

const ResponseContainer = ({ children }) => {
  return <div className={styles.container}>{children}</div>;
};

export default ResponseContainer;
