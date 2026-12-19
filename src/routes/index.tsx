import { Title } from "@solidjs/meta";

import { Avatar } from "~/components/ui/avatar";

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
      <Avatar src="https://i.pravatar.cc/300?u=a" alt="avatar" />
    </main>
  );
}
