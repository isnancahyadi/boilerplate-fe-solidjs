import { useTranslation } from "~/context/translation-context";

import { Checkbox, CheckboxGroup } from "~/components/ui/checkbox";

import { DemoExample } from "~/features/ui-docs/components/shared/DemoExample";
import { PropsSection } from "~/features/ui-docs/components/shared/PropsSection";

import { CHECKBOX_GROUP_PROPS, CHECKBOX_PROPS } from "./checkbox.props";
import { CHECKBOX_GROUP_SNIPPET, CHECKBOX_SNIPPET } from "./checkbox.snippets";

const DEMO_CHECKBOX_GROUP_ITEMS = [
  { value: "react", label: "React" },
  { value: "solid", label: "Solid" },
  { value: "vue", label: "Vue", disabled: true },
];

export function CheckboxDocs() {
  const { t } = useTranslation();

  return (
    <article class="border-b border-border pb-10 md:pb-12">
      <header class="max-w-3xl space-y-3">
        <h1 class="text-3xl font-semibold tracking-tight text-foreground">{t("uiDocs.checkboxTitle")}</h1>
        <p class="text-sm leading-relaxed text-muted-foreground">{t("uiDocs.checkboxDescription")}</p>{" "}
      </header>
      <DemoExample title={t("uiDocs.checkboxExampleStates")} code={CHECKBOX_SNIPPET} codeLabel={t("uiDocs.viewCode")}>
        <div class="grid justify-items-start gap-4">
          <Checkbox label={t("uiDocs.checkboxLabel")} />
          <Checkbox label={t("uiDocs.checkboxLabelDefault")} defaultChecked />
          <Checkbox label={t("uiDocs.checkboxLabelIndeterminate")} checked="indeterminate" />
          <Checkbox label={t("uiDocs.checkboxLabelDisabled")} disabled />
        </div>
      </DemoExample>
      <DemoExample
        title={t("uiDocs.checkboxGroupTitle")}
        code={CHECKBOX_GROUP_SNIPPET}
        codeLabel={t("uiDocs.viewCode")}
      >
        <CheckboxGroup name="framework" defaultValue={["solid"]} items={DEMO_CHECKBOX_GROUP_ITEMS} />
      </DemoExample>
      <PropsSection
        title={t("uiDocs.propsTitle")}
        note={t("uiDocs.propsNote")}
        tables={[{ props: CHECKBOX_PROPS }, { label: "CheckboxGroup", props: CHECKBOX_GROUP_PROPS }]}
      />
    </article>
  );
}
