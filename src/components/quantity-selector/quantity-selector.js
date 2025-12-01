import "./quantity-selector.css";

// TODO #6 Ostyluj i przygotuj działanie quantity selectora, który pojawia się w paru miejscach na stronie(między innymi na karcie produktu oraz w koszyku).
// Powinien mieć dwa warianty rozmiaru, które musisz zawrzeć w opcjach.
export const quantitySelector = ({ id } = { id: "" }) => {
  return `<div id="${id}" class="quantity-selector">...</div>`;
};

export const quantitySelectorController = (
  id = "",
  onIncrement,
  onDecrement
) => {
  // Pobierz element po id
  // Dodaj listener na kazdy przycisk który dodałeś powyzej w html. W listenerach wywołaj przekazane do funkcji akcje onIncrement oraz onDecrement.

  return () => {
    // Ta funkcja powinna zwracać aktualna wartość quantity-selectora.
  };
};
