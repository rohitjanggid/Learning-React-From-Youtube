import AppName from "./compoments/AppName";
import AppMoto from "./compoments/AppMoto";
import AppTime from "./compoments/AppTime";
import "./App.css";

function App() {
  return (
    <center className="clock-container">
      <AppName></AppName>
      <AppMoto></AppMoto>
      <AppTime></AppTime>
    </center>
  );
}

export default App;
