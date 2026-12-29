import React from "react";
import styles from "./Tab.module.css";

const Tab = ({
  tabitems = [],
  onClick = () => {},
  activetab,
  optionalText,
  indexForTheOptionalText,
}) => {
  return (
    <div className={styles.tabContainer}>
      {tabitems.map((tabItem, index) => (
        <div
          key={index}
          className={
            activetab === tabItem.value ? styles.tabItemActive : styles.tabItem
          }
          onClick={() => onClick(tabItem.value)}
        >
          {tabItem.label}{" "}
          {optionalText && indexForTheOptionalText === index ? (
            <span className={styles.optionalText}>( {optionalText} )</span>
          ) : null}
        </div>
      ))}
    </div>
  );
};

export default Tab;
