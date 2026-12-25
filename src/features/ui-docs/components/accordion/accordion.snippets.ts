export const ACCORDION_SNIPPET = `import { Accordion } from "~/components/ui/accordion";

import { ACCORDION_PROPS } from "./accordion.props";

<Accordion
  items={[
    {
      value: "ark-ui",
      title: "What is Ark UI?",
      content: "A headless component library for building accessible web apps.",
    },
    {
      value: "getting-started",
      title: "How do I get started?",
      content: "Import a component from this project and provide the props it needs.",
    },
  ]}
/>`;

export const ACCORDION_HORIZONTAL_SNIPPET = `import { Accordion } from "~/components/ui/accordion";

import { ACCORDION_PROPS } from "./accordion.props";

const items = [
  {
    value: "ark-ui",
    title: "What is Ark UI?",
    content: "A headless component library for building accessible web apps.",
  },
];

<Accordion
  items={items}
  orientation="horizontal"
  classes={{ root: "h-72" }}
/>`;
