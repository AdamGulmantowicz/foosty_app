import "./quantity-selector.css";

// TODO #6 Ostyluj i przygotuj działanie quantity selectora, który pojawia się w paru miejscach na stronie(między innymi na karcie produktu oraz w koszyku).
// Powinien mieć dwa warianty rozmiaru, które musisz zawrzeć w opcjach.
export const quantitySelector = ({ id } = { id: "" }) => {
  return `<div id="${id}" class="quantity-selector">
      <button class="decrement">-</button>
      <span class="display"></span>
      <button class="increment">+</button>
  </div>`;
};

export const quantitySelectorController = (
  id = "",
  onIncrement,
  onDecrement
) => {
  // Pobierz element po id
  // Dodaj listener na kazdy przycisk który dodałeś powyzej w html. W listenerach wywołaj przekazane do funkcji akcje onIncrement oraz onDecrement.
  let value = 0;
  const element = document.getElementById(id);
  const decrementBtn = element.querySelector(".decrement");
  const incrementBtn = element.querySelector(".increment");
  const display = element.querySelector(".display");

  const updateState = () => {
    display.innerText = value;
  };

  decrementBtn.addEventListener("click", () => {
    value -= 1;
    updateState();
    onDecrement();
  });

  incrementBtn.addEventListener("click", () => {
    value += 1;
    updateState();
    onIncrement();
  });

  return () => {
    return value;
  };
};
