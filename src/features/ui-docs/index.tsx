import { Title } from "@solidjs/meta";

import { useTranslation } from "~/context/translation-context";

import { Accordion } from "~/components/ui/accordion";
import { Avatar } from "~/components/ui/avatar";
import { Checkbox, CheckboxGroup } from "~/components/ui/checkbox";
import { Combobox } from "~/components/ui/combobox";

const ACCORDION_SNIPPET = `import { Accordion } from "~/components/ui/accordion";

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
  ]}
/>`;

const DEMO_ACCORDION_ITEMS = [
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
];

const AVATAR_SNIPPET = `import { Avatar } from "~/components/ui/avatar";

<Avatar
  src="https://i.pravatar.cc/300?u=a"
  alt="Foto profil"
  fallback="AR"
/>`;

const DEMO_AVATAR_SRC = "https://i.pravatar.cc/300?u=a";

const _CHECKBOX_SNIPPET = `import { Checkbox } from "~/components/ui/checkbox";

<Checkbox label="Accept terms and conditions" />
<Checkbox label="Checked by default" defaultChecked />
<Checkbox label="Partially selected" checked="indeterminate" />
<Checkbox label="Not available" disabled />`;

const DEMO_GROUP_ITEMS = [
  { value: "react", label: "React" },
  { value: "solid", label: "Solid" },
  { value: "vue", label: "Vue", disabled: true },
];

const CHECKBOX_GROUP_SNIPPET = `import { CheckboxGroup } from "~/components/ui/checkbox";

<CheckboxGroup
  name="framework"
  defaultValue={["solid"]}
  items={[
    { value: "react", label: "React" },
    { value: "solid", label: "Solid" },
    { value: "vue", label: "Vue", disabled: true },
  ]}
/>`;

const COMBOBOX_SNIPPET = `import { Combobox } from "~/components/ui/combobox";

<Combobox
  items={[
    { label: "React", value: "react" },
    { label: "Solid", value: "solid" },
    { label: "Vue", value: "vue", disabled: true },
  ]}
  placeholder="Select a framework"
  emptyText="No results found"
/>`;

const DEMO_COMBOBOX_ITEMS = [
  { label: "React", value: "react" },
  { label: "Solid", value: "solid" },
  { label: "Vue", value: "vue", disabled: true },
];

const COMBOBOX_GROUP_SNIPPET = `import { Combobox } from "~/components/ui/combobox";

<Combobox
  items={[
    { label: "React", value: "react", category: "Frontend" },
    { label: "Jest", value: "jest", category: "Testing" },
  ]}
  groupBy={(item) => item.category}
/>`;

type DemoComboboxGroupItem = { label: string; value: string; category: string };

const DEMO_COMBOBOX_GROUP_ITEMS: Array<DemoComboboxGroupItem> = [
  { label: "React", value: "react", category: "Frontend" },
  { label: "Solid", value: "solid", category: "Frontend" },
  { label: "Jest", value: "jest", category: "Testing" },
  { label: "Vitest", value: "vitest", category: "Testing" },
];

const COMBOBOX_MULTIPLE_SNIPPET = `import { Combobox } from "~/components/ui/combobox";
import { createSignal } from "solid-js";

const [skills, setSkills] = createSignal<Array<string>>([]);

<Combobox
  multiple
  closeOnSelect={false}
  items={[
    { label: "React", value: "react" },
    { label: "Solid", value: "solid" },
    { label: "Vue", value: "vue" },
  ]}
  value={skills()}
  onValueChange={(details) => setSkills(details.value)}
/>`;

export default function UiDocsPage() {
  const { t } = useTranslation();

  return (
    <main class="mx-auto max-w-3xl space-y-10 p-6">
      <Title>{t("uiDocs.title")}</Title>
      <header class="space-y-1">
        <h1 class="text-2xl font-bold text-foreground">{t("uiDocs.title")}</h1>
        <p class="text-sm text-muted-foreground">{t("uiDocs.description")}</p>
        <p class="text-xs text-muted-foreground">{t("uiDocs.devOnlyNotice")}</p>
      </header>

      <section class="space-y-4 rounded-lg border border-border bg-card p-4">
        <h2 class="text-lg font-semibold text-foreground">{t("uiDocs.accordionTitle")}</h2>
        <p class="text-sm text-muted-foreground">{t("uiDocs.accordionDescription")}</p>

        <div class="space-y-2">
          <h3 class="text-sm font-medium text-foreground">{t("uiDocs.demo")}</h3>
          <Accordion items={DEMO_ACCORDION_ITEMS} />
        </div>

        <div class="space-y-2">
          <h3 class="text-sm font-medium text-foreground">{t("uiDocs.demoHorizontal")}</h3>
          <Accordion items={DEMO_ACCORDION_ITEMS} orientation="horizontal" classes={{ root: "h-72" }} />
        </div>

        <div class="space-y-2">
          <h3 class="text-sm font-medium text-foreground">{t("uiDocs.usage")}</h3>
          <pre class="overflow-x-auto rounded-md bg-muted p-3 text-xs leading-relaxed">
            <code>{ACCORDION_SNIPPET}</code>
          </pre>
        </div>
      </section>

      <section class="space-y-4 rounded-lg border border-border bg-card p-4">
        <h2 class="text-lg font-semibold text-foreground">{t("uiDocs.avatarTitle")}</h2>
        <p class="text-sm text-muted-foreground">{t("uiDocs.avatarDescription")}</p>

        <div class="space-y-2">
          <h3 class="text-sm font-medium text-foreground">{t("uiDocs.demo")}</h3>
          <div class="flex items-center gap-3">
            <Avatar src={DEMO_AVATAR_SRC} alt="avatar" fallback="AR" />
            <Avatar fallback="AR" />
            <Avatar fallback="AR" classes={{ root: "size-8 text-xs", fallback: "text-xs" }} />
          </div>
        </div>

        <div class="space-y-2">
          <h3 class="text-sm font-medium text-foreground">{t("uiDocs.usage")}</h3>
          <pre class="overflow-x-auto rounded-md bg-muted p-3 text-xs leading-relaxed">
            <code>{AVATAR_SNIPPET}</code>
          </pre>
        </div>
      </section>

      <section class="space-y-4 rounded-lg border border-border bg-card p-4">
        <h2 class="text-lg font-semibold text-foreground">{t("uiDocs.checkboxTitle")}</h2>
        <p class="text-sm text-muted-foreground">{t("uiDocs.checkboxDescription")}</p>

        <div class="space-y-2">
          <h3 class="text-sm font-medium text-foreground">{t("uiDocs.demo")}</h3>
          <div class="flex flex-col items-start gap-3">
            <Checkbox label={t("uiDocs.checkboxLabel")} />
            <Checkbox label={t("uiDocs.checkboxLabelDefault")} defaultChecked />
            <Checkbox label={t("uiDocs.checkboxLabelIndeterminate")} checked="indeterminate" />
            <Checkbox label={t("uiDocs.checkboxLabelDisabled")} disabled />
          </div>
        </div>

        <div class="space-y-2">
          <h3 class="text-sm font-medium text-foreground">{t("uiDocs.checkboxGroupTitle")}</h3>
          <CheckboxGroup name="framework" defaultValue={["solid"]} items={DEMO_GROUP_ITEMS} />
        </div>

        <div class="space-y-2">
          <h3 class="text-sm font-medium text-foreground">{t("uiDocs.usage")}</h3>
          <pre class="overflow-x-auto rounded-md bg-muted p-3 text-xs leading-relaxed">
            <code>{CHECKBOX_GROUP_SNIPPET}</code>
          </pre>
        </div>
      </section>

      <section class="space-y-4 rounded-lg border border-border bg-card p-4">
        <h2 class="text-lg font-semibold text-foreground">{t("uiDocs.comboboxTitle")}</h2>
        <p class="text-sm text-muted-foreground">{t("uiDocs.comboboxDescription")}</p>

        <div class="space-y-2">
          <h3 class="text-sm font-medium text-foreground">{t("uiDocs.demo")}</h3>
          <Combobox
            items={DEMO_COMBOBOX_ITEMS}
            label={t("uiDocs.comboboxLabel")}
            placeholder={t("placeholder.select")}
            emptyText={t("uiDocs.comboboxEmpty")}
          />
        </div>

        <div class="space-y-2">
          <h3 class="text-sm font-medium text-foreground">{t("uiDocs.usage")}</h3>
          <pre class="overflow-x-auto rounded-md bg-muted p-3 text-xs leading-relaxed">
            <code>{COMBOBOX_SNIPPET}</code>
          </pre>
        </div>
      </section>

      <section class="space-y-4 rounded-lg border border-border bg-card p-4">
        <h2 class="text-lg font-semibold text-foreground">{t("uiDocs.comboboxGroupTitle")}</h2>
        <p class="text-sm text-muted-foreground">{t("uiDocs.comboboxGroupDescription")}</p>

        <div class="space-y-2">
          <h3 class="text-sm font-medium text-foreground">{t("uiDocs.demo")}</h3>
          <Combobox
            items={DEMO_COMBOBOX_GROUP_ITEMS}
            groupBy={(item) => item.category}
            label={t("uiDocs.comboboxLabel")}
            placeholder={t("placeholder.select")}
            emptyText={t("uiDocs.comboboxEmpty")}
          />
        </div>

        <div class="space-y-2">
          <h3 class="text-sm font-medium text-foreground">{t("uiDocs.usage")}</h3>
          <pre class="overflow-x-auto rounded-md bg-muted p-3 text-xs leading-relaxed">
            <code>{COMBOBOX_GROUP_SNIPPET}</code>
          </pre>
        </div>
      </section>

      <section class="space-y-4 rounded-lg border border-border bg-card p-4">
        <h2 class="text-lg font-semibold text-foreground">{t("uiDocs.comboboxMultipleTitle")}</h2>
        <p class="text-sm text-muted-foreground">{t("uiDocs.comboboxMultipleDescription")}</p>

        <div class="space-y-2">
          <h3 class="text-sm font-medium text-foreground">{t("uiDocs.demo")}</h3>
          <Combobox
            multiple
            closeOnSelect={false}
            items={DEMO_COMBOBOX_ITEMS}
            label={t("uiDocs.comboboxLabel")}
            placeholder={t("placeholder.select")}
            emptyText={t("uiDocs.comboboxEmpty")}
          />
        </div>

        <div class="space-y-2">
          <h3 class="text-sm font-medium text-foreground">{t("uiDocs.usage")}</h3>
          <pre class="overflow-x-auto rounded-md bg-muted p-3 text-xs leading-relaxed">
            <code>{COMBOBOX_MULTIPLE_SNIPPET}</code>
          </pre>
        </div>
      </section>
    </main>
  );
}
