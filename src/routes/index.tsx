import { Title } from "@solidjs/meta";

import { Accordion } from "~/components/ui/accordion";

export default function Home() {
  return (
    <main>
      <Title>Hello World</Title>
      <h1>Hello world!</h1>
      <p>
        Visit{" "}
        <a href="https://start.solidjs.com" target="_blank" rel="noopener">
          start.solidjs.com
        </a>{" "}
        to learn how to build SolidStart apps.
      </p>
      <Accordion
        items={[
          {
            value: "ark-ui",
            title: "What is Ark UI?",
            content: "A headless component library for building accessible web apps.",
          },
          {
            value: "getting-started",
            title: "How to get started?",
            content: "Install the package and import the components you need.",
          },
          {
            value: "maintainers",
            title: "Who maintains this project?",
            content: "Ark UI is maintained by the Chakra UI team.",
          },
        ]}
      />
    </main>
  );
}
