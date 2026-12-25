import { A } from "@solidjs/router";

import { useTranslation } from "~/context/translation-context";

export function UnknownComponentDocs() {
  const { t } = useTranslation();

  return (
    <article class="pb-10 md:pb-12">
      <h1 class="text-2xl font-semibold text-foreground">{t("uiDocs.unknownComponent")}</h1>
      <A
        href="/docs/ui"
        class="mt-3 inline-block text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-ring"
      >
        {t("uiDocs.overview")}
      </A>
    </article>
  );
}
