import { createMemo } from "solid-js";

import { useTranslation } from "~/context/translation-context";

import { Accordion } from "~/components/ui/accordion";

import { DemoExample } from "~/features/ui-docs/components/shared/DemoExample";
import { PropsSection } from "~/features/ui-docs/components/shared/PropsSection";

import { ACCORDION_PROPS } from "./accordion.props";
import { ACCORDION_HORIZONTAL_SNIPPET, ACCORDION_SNIPPET } from "./accordion.snippets";

export function AccordionDocs() {
  const { t } = useTranslation();

  const accordionItems = createMemo(() => [
    {
      value: "ark-ui",
      title: t("uiDocs.accordionQuestion"),
      content: t("uiDocs.accordionAnswer"),
    },
    {
      value: "getting-started",
      title: t("uiDocs.accordionGettingStarted"),
      content: t("uiDocs.accordionGettingStartedAnswer"),
    },
    {
      value: "maintainers",
      title: t("uiDocs.accordionMaintainers"),
      content: t("uiDocs.accordionMaintainersAnswer"),
    },
  ]);

  return (
    <article class="border-b border-border pb-10 md:pb-12">
      <header class="max-w-3xl space-y-3">
        <h1 class="text-3xl font-semibold tracking-tight text-foreground">{t("uiDocs.accordionTitle")}</h1>
        <p class="text-sm leading-relaxed text-muted-foreground">{t("uiDocs.accordionDescription")}</p>{" "}
      </header>
      <DemoExample
        title={t("uiDocs.accordionExampleDefault")}
        code={ACCORDION_SNIPPET}
        codeLabel={t("uiDocs.viewCode")}
      >
        <Accordion items={accordionItems()} />
      </DemoExample>
      <DemoExample
        title={t("uiDocs.accordionExampleHorizontal")}
        code={ACCORDION_HORIZONTAL_SNIPPET}
        codeLabel={t("uiDocs.viewCode")}
      >
        <Accordion items={accordionItems()} orientation="horizontal" classes={{ root: "h-72" }} />
      </DemoExample>
      <PropsSection title={t("uiDocs.propsTitle")} note={t("uiDocs.propsNote")} tables={[{ props: ACCORDION_PROPS }]} />
    </article>
  );
}
