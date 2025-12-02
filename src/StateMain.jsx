
import { Person } from "./State";
import { Person1 } from "./NewState";
import App from "./App";
import "./index.css";

function MainPage() {
  return (
    <div className="container">

      <div className="section">
        <h2>Color Changer</h2>
        <App />
      </div>

      <div className="section">
        <h2>Controlled vs Uncontrolled Input</h2>
        <Person1 />
      </div>

      <div className="section">
        <h2>Person Component</h2>
        <Person />
      </div>
      
    </div>
  );
}

export default MainPage;
