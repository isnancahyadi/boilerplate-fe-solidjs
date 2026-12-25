import { Title } from "@solidjs/meta";
import { useParams } from "@solidjs/router";
import { type Component, createMemo } from "solid-js";
import { Dynamic } from "solid-js/web";

import { useTranslation } from "~/context/translation-context";

import { AccordionDocs } from "~/features/ui-docs/components/accordion/AccordionDocs";
import { AvatarDocs } from "~/features/ui-docs/components/avatar/AvatarDocs";
import { CheckboxDocs } from "~/features/ui-docs/components/checkbox/CheckboxDocs";
import { ComboboxDocs } from "~/features/ui-docs/components/combobox/ComboboxDocs";
import { OverviewPage } from "~/features/ui-docs/components/shared/OverviewPage";
import { SideNavUIDocs } from "~/features/ui-docs/components/shared/SideNav";
import { UnknownComponentDocs } from "~/features/ui-docs/components/shared/UnknownComponentDocs";

const COMPONENT_DOCS: Record<string, Component> = {
  accordion: AccordionDocs,
  avatar: AvatarDocs,
  checkbox: CheckboxDocs,
  combobox: ComboboxDocs,
};

export default function UiDocsPage() {
  const { t } = useTranslation();
  const params = useParams();

  const DocsComponent = createMemo(() => {
    const key = params.component;
    if (!key) return OverviewPage;
    return COMPONENT_DOCS[key] ?? UnknownComponentDocs;
  });

  return (
    <div class="grid min-h-screen bg-background lg:grid-cols-[15rem_minmax(0,1fr)]">
      <Title>{t("uiDocs.title")}</Title>

      <SideNavUIDocs />
      <main class="min-w-0">
        <div class="mx-auto w-full max-w-6xl px-5 py-10 md:px-10 md:py-14">
          <Dynamic component={DocsComponent()} />
        </div>
      </main>
    </div>
  );
}
