import { createMemo, createSignal } from "solid-js";

import { useTranslation } from "~/context/translation-context";

import { Combobox } from "~/components/ui/combobox";

import { DemoExample } from "~/features/ui-docs/components/shared/DemoExample";
import { PropsSection } from "~/features/ui-docs/components/shared/PropsSection";

import { COMBOBOX_PROPS } from "./combobox.props";
import { COMBOBOX_GROUP_SNIPPET, COMBOBOX_MULTIPLE_SNIPPET, COMBOBOX_SNIPPET } from "./combobox.snippets";

const DEMO_COMBOBOX_ITEMS = [
  { label: "React", value: "react" },
  { label: "Solid", value: "solid" },
  { label: "Vue", value: "vue", disabled: true },
];

type DemoComboboxGroupItem = { label: string; value: string; category: string };

export function ComboboxDocs() {
  const { t } = useTranslation();
  const [selectedFrameworks, setSelectedFrameworks] = createSignal<Array<string>>([]);

  const groupedComboboxItems = createMemo<Array<DemoComboboxGroupItem>>(() => [
    { label: "React", value: "react", category: t("uiDocs.groupFrontend") },
    { label: "Solid", value: "solid", category: t("uiDocs.groupFrontend") },
    { label: "Jest", value: "jest", category: t("uiDocs.groupTesting") },
    { label: "Vitest", value: "vitest", category: t("uiDocs.groupTesting") },
  ]);

  return (
    <article class="border-b border-border pb-10 md:pb-12">
      <header class="max-w-3xl space-y-3">
        <h1 class="text-3xl font-semibold tracking-tight text-foreground">{t("uiDocs.comboboxTitle")}</h1>
        <p class="text-sm leading-relaxed text-muted-foreground">{t("uiDocs.comboboxDescription")}</p>{" "}
      </header>
      <DemoExample title={t("uiDocs.comboboxExampleDefault")} code={COMBOBOX_SNIPPET} codeLabel={t("uiDocs.viewCode")}>
        <Combobox
          items={DEMO_COMBOBOX_ITEMS}
          label={t("uiDocs.comboboxLabel")}
          placeholder={t("uiDocs.comboboxPlaceholder")}
          emptyText={t("uiDocs.comboboxEmpty")}
        />
      </DemoExample>
      <DemoExample
        title={t("uiDocs.comboboxGroupTitle")}
        code={COMBOBOX_GROUP_SNIPPET}
        codeLabel={t("uiDocs.viewCode")}
      >
        <Combobox
          items={groupedComboboxItems()}
          groupBy={(item) => item.category}
          label={t("uiDocs.comboboxLabel")}
          placeholder={t("uiDocs.comboboxPlaceholder")}
          emptyText={t("uiDocs.comboboxEmpty")}
        />
      </DemoExample>
      <DemoExample
        title={t("uiDocs.comboboxMultipleTitle")}
        code={COMBOBOX_MULTIPLE_SNIPPET}
        codeLabel={t("uiDocs.viewCode")}
      >
        <div class="grid gap-3">
          <Combobox
            multiple
            closeOnSelect={false}
            items={DEMO_COMBOBOX_ITEMS}
            label={t("uiDocs.comboboxLabel")}
            placeholder={t("uiDocs.comboboxPlaceholder")}
            emptyText={t("uiDocs.comboboxEmpty")}
            value={selectedFrameworks()}
            onValueChange={(details) => setSelectedFrameworks(details.value)}
          />
          <p aria-live="polite" class="text-xs text-muted-foreground">
            {t("uiDocs.selectedFrameworks")}: {selectedFrameworks().join(", ") || t("uiDocs.none")}
          </p>
        </div>
      </DemoExample>
      <PropsSection title={t("uiDocs.propsTitle")} note={t("uiDocs.propsNote")} tables={[{ props: COMBOBOX_PROPS }]} />
    </article>
  );
}
