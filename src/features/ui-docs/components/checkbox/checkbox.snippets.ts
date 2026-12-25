export const CHECKBOX_SNIPPET = `import { Checkbox } from "~/components/ui/checkbox";

<Checkbox label="Accept the terms and conditions" />
<Checkbox label="Selected by default" defaultChecked />
<Checkbox label="Partially selected" checked="indeterminate" />
<Checkbox label="Unavailable option" disabled />`;

export const CHECKBOX_GROUP_SNIPPET = `import { CheckboxGroup } from "~/components/ui/checkbox";

<CheckboxGroup
  name="framework"
  defaultValue={["solid"]}
  items={[
    { value: "react", label: "React" },
    { value: "solid", label: "Solid" },
    { value: "vue", label: "Vue", disabled: true },
  ]}
/>`;
