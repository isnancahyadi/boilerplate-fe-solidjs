import { A } from "@solidjs/router";
import { createMemo, For } from "solid-js";

import { useTranslation } from "~/context/translation-context";

export function SideNavUIDocs() {
  const { t } = useTranslation();

  const navItems = createMemo(() => [
    { href: "/docs/ui", label: t("uiDocs.overview"), end: true },
    { href: "/docs/ui/accordion", label: t("uiDocs.accordionTitle") },
    { href: "/docs/ui/avatar", label: t("uiDocs.avatarTitle") },
    { href: "/docs/ui/checkbox", label: t("uiDocs.checkboxTitle") },
    { href: "/docs/ui/combobox", label: t("uiDocs.comboboxTitle") },
  ]);

  return (
    <aside class="border-b border-border bg-surface-primary lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:border-e">
      <div class="mx-auto grid max-w-6xl gap-5 p-4 md:p-6 lg:h-full lg:max-w-none lg:grid-rows-[auto_1fr] lg:gap-10 lg:p-6">
        <A
          href="/docs/ui"
          end
          class="grid gap-1 rounded-md text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span class="text-sm font-semibold">{t("uiDocs.title")}</span>
          <span class="text-xs text-muted-foreground">{t("uiDocs.description")}</span>
        </A>

        <nav aria-label={t("uiDocs.componentNavigation")} class="grid content-start gap-2">
          <p class="px-3 text-xs font-medium text-muted-foreground">{t("uiDocs.components")}</p>
          <div class="grid grid-cols-2 gap-1 sm:grid-cols-5 lg:grid-cols-1">
            <For each={navItems()}>
              {(item) => (
                <A
                  href={item.href}
                  end={item.end}
                  class="rounded-md px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  activeClass="bg-background font-medium text-foreground"
                  inactiveClass="text-muted-foreground hover:bg-background hover:text-foreground"
                >
                  {item.label}
                </A>
              )}
            </For>
          </div>
        </nav>
      </div>
    </aside>
  );
}
