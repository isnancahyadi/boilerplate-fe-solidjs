import { useTranslation } from "~/context/translation-context";

import { Avatar } from "~/components/ui/avatar";

import { DemoExample } from "~/features/ui-docs/components/shared/DemoExample";
import { PropsSection } from "~/features/ui-docs/components/shared/PropsSection";

import { AVATAR_PROPS } from "./avatar.props";
import { AVATAR_SNIPPET } from "./avatar.snippets";

const DEMO_AVATAR_SRC = "https://i.pravatar.cc/300?u=a";

export function AvatarDocs() {
  const { t } = useTranslation();

  return (
    <article class="border-b border-border pb-10 md:pb-12">
      <header class="max-w-3xl space-y-3">
        <h1 class="text-3xl font-semibold tracking-tight text-foreground">{t("uiDocs.avatarTitle")}</h1>
        <p class="text-sm leading-relaxed text-muted-foreground">{t("uiDocs.avatarDescription")}</p>{" "}
      </header>
      <DemoExample title={t("uiDocs.avatarExample")} code={AVATAR_SNIPPET} codeLabel={t("uiDocs.viewCode")}>
        <div class="grid grid-cols-2 gap-5 sm:grid-cols-3">
          <div class="grid justify-items-center gap-2">
            <Avatar src={DEMO_AVATAR_SRC} alt={t("uiDocs.avatarAlt")} fallback="AR" />
            <span class="text-xs text-muted-foreground">{t("uiDocs.avatarWithImage")}</span>
          </div>
          <div class="grid justify-items-center gap-2">
            <Avatar fallback="AR" />
            <span class="text-xs text-muted-foreground">{t("uiDocs.avatarFallbackInitials")}</span>
          </div>
          <div class="grid justify-items-center gap-2">
            <Avatar fallback="AR" classes={{ root: "size-8 text-xs", fallback: "text-xs" }} />
            <span class="text-xs text-muted-foreground">{t("uiDocs.avatarSmall")}</span>
          </div>
        </div>
      </DemoExample>
      <PropsSection title={t("uiDocs.propsTitle")} note={t("uiDocs.propsNote")} tables={[{ props: AVATAR_PROPS }]} />
    </article>
  );
}
