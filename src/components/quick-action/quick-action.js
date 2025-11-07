import "./quick-action.css";

// TODO 4 ostyluj przycisk quick action, który na stronie znajduje się na widoku produktu w sekcji "Ingredients"
// Rozszerz jego html, dodaj tag img, aby wyświetlał obrazek jaki jest przekazywany do konfiguracji komponentu.
export const quickAction = (
  { content, id, imageUrl } = { id: "", content: "" }
) => {
  return `<button id="${id}" class"quick-action">${content}</button>`;
};
