import styles from "./Items.module.css";

function Items({ fooditem, bought, handleBuyButton }) {
  return (
    <>
      <li className={`list-group-item ${bought && "active"}`}>
        <span className={styles["kg-span"]}>{fooditem}</span>
        <button
          className={`${styles.button} btn btn-info`}
          onClick={handleBuyButton}
        >
          Buy
        </button>
      </li>
    </>
  );
}

export default Items;
