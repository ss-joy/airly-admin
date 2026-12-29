import styles from "./actionButton.module.css";

const ActionButton = ({
  label = "",
  Icon = null,
  inverse = false,
  style = {},
  onClick = () => {},
  disabled = false,
}) => {
  return (
    <button
      className={
        inverse ? `${styles["btn"]} ${styles["inverse"]}` : `${styles["btn"]}`
      }
      style={style}
      onClick={onClick}
      disabled={disabled}
    >
      {Icon && <Icon />}
      <span>{label}</span>
    </button>
  );
};

export default ActionButton;
