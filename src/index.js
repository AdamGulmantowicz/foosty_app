import { button } from "./components/button/button";
import {
  quantitySelector,
  quantitySelectorController,
} from "./components/quantity-selector/quantity-selector";
import { quickAction } from "./components/quick-action/quick-action";
import "./global.css";
const root = document.getElementById("root");

root.insertAdjacentHTML("beforeend", quickAction({ content: "Hello world!" }));
root.insertAdjacentHTML("beforeend", button({ content: "Hello world!" }));

root.insertAdjacentHTML(
  "beforeend",
  quantitySelector({ id: "quantity-selector" })
);
quantitySelectorController(
  { id: "quantity-selector" },
  () => {
    console.log("increment!");
  },
  () => {
    console.log("decrement!");
  }
);
