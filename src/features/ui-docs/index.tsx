import { Title } from "@solidjs/meta";

import { useTranslation } from "~/context/translation-context";

import { Accordion } from "~/components/ui/accordion";
import { Avatar } from "~/components/ui/avatar";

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
    </main>
  );
}
