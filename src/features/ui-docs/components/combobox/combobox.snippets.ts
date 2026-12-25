export const COMBOBOX_SNIPPET = `import { Combobox } from "~/components/ui/combobox";

import { COMBOBOX_PROPS } from "./combobox.props";

<Combobox
  items={[
    { label: "React", value: "react" },
    { label: "Solid", value: "solid" },
    { label: "Vue", value: "vue", disabled: true },
  ]}
  placeholder="Search frameworks..."
  emptyText="No matching frameworks."
/>`;

export const COMBOBOX_GROUP_SNIPPET = `import { Combobox } from "~/components/ui/combobox";

import { COMBOBOX_PROPS } from "./combobox.props";

<Combobox
  items={[
    { label: "React", value: "react", category: "Frontend" },
    { label: "Jest", value: "jest", category: "Testing" },
  ]}
  groupBy={(item) => item.category}
/>`;

export const COMBOBOX_MULTIPLE_SNIPPET = `import { createSignal } from "solid-js";
import { Combobox } from "~/components/ui/combobox";

import { COMBOBOX_PROPS } from "./combobox.props";

const [frameworks, setFrameworks] = createSignal<Array<string>>([]);

<Combobox
  multiple
  closeOnSelect={false}
  items={[
    { label: "React", value: "react" },
    { label: "Solid", value: "solid" },
    { label: "Vue", value: "vue" },
  ]}
  value={frameworks()}
  onValueChange={(details) => setFrameworks(details.value)}
/>`;
