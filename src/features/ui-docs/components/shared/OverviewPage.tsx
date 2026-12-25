import { A } from "@solidjs/router";
import { createMemo, For } from "solid-js";

import { useTranslation } from "~/context/translation-context";

export function OverviewPage() {
  const { t } = useTranslation();

  const componentCards = createMemo(() => [
    {
      href: "/docs/ui/accordion",
      title: t("uiDocs.accordionTitle"),
      description: t("uiDocs.accordionDescription"),
    },
    {
      href: "/docs/ui/avatar",
      title: t("uiDocs.avatarTitle"),
      description: t("uiDocs.avatarDescription"),
    },
    {
      href: "/docs/ui/checkbox",
      title: t("uiDocs.checkboxTitle"),
      description: t("uiDocs.checkboxDescription"),
    },
    {
      href: "/docs/ui/combobox",
      title: t("uiDocs.comboboxTitle"),
      description: t("uiDocs.comboboxDescription"),
    },
  ]);

  return (
    <>
      <header class="border-b border-border pb-10">
        <p class="text-sm font-medium text-primary">{t("uiDocs.components")}</p>
        <h1 class="mt-3 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">{t("uiDocs.title")}</h1>
        <p class="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">{t("uiDocs.description")}</p>
        <p class="mt-5 inline-block rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
          {t("uiDocs.devOnlyNotice")}
        </p>
      </header>
      <div class="grid gap-4 py-10 sm:grid-cols-2 md:py-12">
        <For each={componentCards()}>
          {(card) => (
            <A
              href={card.href}
              class="grid content-start gap-2 rounded-lg border border-border bg-surface-primary p-5 outline-none transition-colors hover:border-primary focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span class="text-lg font-semibold text-foreground">{card.title}</span>
              <span class="text-sm leading-relaxed text-muted-foreground">{card.description}</span>
            </A>
          )}
        </For>
      </div>
    </>
  );
}
