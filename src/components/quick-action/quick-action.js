import "./quick-action.css";

// TODO 4 ostyluj przycisk quick action, który na stronie znajduje się na widoku produktu w sekcji "Ingredients"
// Rozszerz jego html, dodaj tag img, aby wyświetlał obrazek jaki jest przekazywany do konfiguracji komponentu.
export const quickAction = (
    { content = "", id = "", imageUrl = "" } = {}
) => {
    return `
    <button id="${id}" class="quick-action">
      <img src="${imageUrl}" alt="${content}" class="quick-action-icon"/>
      <span class="quick-action-label">${content}</span>
    </button>
  `;
};
