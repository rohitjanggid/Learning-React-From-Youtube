import styles from "./FoodInput.module.css";

const FoodInput = ({handelOnKeyDown}) => {

  return (
    <>
      <input
        className={styles.foodInput}
        type="text"
        placeholder="Search"
        onKeyDown={handelOnKeyDown}
      />
    </>
  );
};

export default FoodInput;
