import { button } from "./components/button/button";
import {
  quantitySelector,
  quantitySelectorController,
} from "./components/quantity-selector/quantity-selector";
import { quickAction } from "./components/quick-action/quick-action";
import "./global.css";

import img from "./assets/Rectangle 29.png";
const root = document.getElementById("root");

root.insertAdjacentHTML(
  "beforeend",
  quickAction({ content: "Hello world!", imageUrl: img })
);
root.insertAdjacentHTML("beforeend", button({ content: "Hello world!" }));

root.insertAdjacentHTML(
  "beforeend",
  quantitySelector({ id: "quantity-selector" })
);

quantitySelectorController(
  "quantity-selector",
  () => {
    console.log("increment!");
  },
  () => {
    console.log("decrement!");
  }
);
