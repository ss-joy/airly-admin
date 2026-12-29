import styles from "../Input/input.module.css";

const Label = ({ label = "", inputContainerStyle = {} }) => {
  return (
    <div className={styles["input-container"]} style={inputContainerStyle}>
      <p className={styles["label-container"]}>{label}</p>
    </div>
  );
};
export default Label;
