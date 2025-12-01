import "./button.css";

// TODO #5 Ten komponent jest bardziej skomplikowany, musi mieć opcję do kontrolowania jego rozmiaru, variantu oraz czy jest to button z sama ikona.
// Dodaj te opcje do konfiguracji jaka przychodzi w parametrze funkcji i kontroluj za pomoca javascriptu jakie klasy przekazesz do buttona.
// Ostyluj wszystkie warianty, dodaj opcję do zmiany typu buttona oraz id.
// Warto przeczytać -> https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals
// https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button
export const button = ({
                         content = "",
                         id = "",
                         type = "button",
                         variant = "primary",
                         size = "md",
                         iconOnly = false,
                       } = {}) => {
  const classes = [
    "button",
    `button--${variant}`,
    `button--${size}`,
    iconOnly ? "button-icon-only" : "",
  ]
      .filter(Boolean)
      .join(" ");

  const innerContent = iconOnly ? "" : content;

  return `<button id="${id}" type="${type}" class="${classes}">${innerContent}</button>`;
};