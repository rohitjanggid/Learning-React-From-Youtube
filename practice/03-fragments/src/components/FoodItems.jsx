import { useState } from "react";
import Items from "./Items";

function FoodItems({ fooditem }) {
  let [activeItems, setActiveItems] = useState([]);

  let onBuyButton = (item, event) => {
    let newItems = [item, ...activeItems];
    setActiveItems(newItems)

  }

  return (
    <>
      <ul className="list-group">
        {fooditem.map((item) => (
          <Items
            key={item}
            fooditem={item}
            bought={activeItems.includes(item)}
            handleBuyButton={(event) => onBuyButton(item, event)}
          ></Items>
        ))}
      </ul>
    </>
  );
}

export default FoodItems;
