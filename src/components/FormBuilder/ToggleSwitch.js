import React from "react";
import styles from "./ToggleSwitch.module.css";

const ToggleSwitch = ({ isActive, onClick = () => {} }) => {
  return (
    <div className={styles.toogleContainer} onClick={onClick}>
      <div
        className={!isActive ? styles.toogleBallOff : styles.toogleBallOn}
      ></div>
    </div>
  );
};

export default ToggleSwitch;
