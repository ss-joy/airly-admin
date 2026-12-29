import React from "react";
import styles from "./TotalResponses.module.css";

const TotalResponses = ({ responseCount }) => {
  return (
    <div className={styles.container}>
      <h1>{responseCount} Responses</h1>
    </div>
  );
};

export default TotalResponses;
