import "bootstrap/dist/css/bootstrap.min.css";
import FoodItems from "./components/FoodItems";
import ErrorMsg from "./components/ErrorMsg";
import Container from "./components/Container";
import FoodInput from "./components/FoodInput";
import "./App.css";
import { useState } from "react";

function App() {
  let [foodItems, setFoodItems] = useState([]);

  const onKeyDown = () => {
    if (event.key === "Enter") {
      let newFoodItem = event.target.value;
      event.target.value = '';
      let newItems = [newFoodItem, ...foodItems];
      setFoodItems(newItems);
    }
  };

  return (
    <>
      <Container>
        <h1 className="food-heading">Healthy Food</h1>
        <FoodInput handelOnKeyDown={onKeyDown}></FoodInput>
        <ErrorMsg fooditem={foodItems}></ErrorMsg>
        <FoodItems fooditem={foodItems}></FoodItems>
      </Container>

      {/* <Container>
        <p>
          Above the list of healthy foods that are good for your health and Well
          beign.
        </p>
      </Container> */}
    </>
  );
}

export default App;
