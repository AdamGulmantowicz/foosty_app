import { button } from "../../../components/button/button.js";

const meta = {
  title: "Components/Button",
  render: button,
  args: {
    content: "Content",
    iconOnly: false,
    variant: "primary",
  },
  argTypes: {
    content: {
      control: "text",
      description: "Content of a button",
      type: "string",
    },
    iconOnly: {
      control: "boolean",
      name: "Display icon only",
    },
    variant: {
      control: "select",
      options: ["primary", "secondary"],
      name: "Variant",
    },
  },
};

export default meta;

export const Primary = {
  args: {
    variant: "primary",
  },
};

export const Secondary = {
  args: {
    variant: "secondary",
  },
};

export const IconOnly = {
  args: {
    iconOnly: true,
  },
};
