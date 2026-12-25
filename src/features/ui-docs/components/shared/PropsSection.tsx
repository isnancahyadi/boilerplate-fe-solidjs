import { For, Show } from "solid-js";

import { useTranslation } from "~/context/translation-context";

import type enUiDocs from "~/locales/en/ui-docs.json";

type PropsSubtree = NonNullable<(typeof enUiDocs)["props"]>;
type ComponentNamespace = keyof PropsSubtree & string;

type PropDescriptionKey = {
  [C in ComponentNamespace]: `uiDocs.props.${C}.${keyof PropsSubtree[C] & string}`;
}[ComponentNamespace];

export interface PropDoc {
  prop: string;
  type: string;
  default: string;
  required: boolean;
  descriptionKey: PropDescriptionKey;
}

export interface PropsSectionTable {
  label?: string;
  props: Array<PropDoc>;
}

export const p = (
  prop: string,
  type: string,
  def: string,
  required: boolean,
  descriptionKey: PropDescriptionKey,
): PropDoc => ({
  prop,
  type,
  default: def,
  required,
  descriptionKey,
});

function PropsTable(props: { rows: Array<PropDoc> }) {
  const { t } = useTranslation();
  return (
    <div class="overflow-x-auto rounded-lg border border-border">
      <table class="w-full border-collapse text-left text-sm">
        <thead>
          <tr class="border-b border-border bg-surface-secondary">
            <th class="px-3 py-2 font-medium text-foreground">{t("uiDocs.propNameHeader")}</th>
            <th class="px-3 py-2 font-medium text-foreground">{t("uiDocs.propTypeHeader")}</th>
            <th class="px-3 py-2 font-medium text-foreground">{t("uiDocs.propDefaultHeader")}</th>
            <th class="px-3 py-2 font-medium text-foreground">{t("uiDocs.propRequiredHeader")}</th>
            <th class="px-3 py-2 font-medium text-foreground">{t("uiDocs.propDescriptionHeader")}</th>
          </tr>
        </thead>
        <tbody>
          <For each={props.rows}>
            {(doc) => (
              <tr class="border-b border-border last:border-b-0">
                <td class="px-3 py-2 align-top font-medium text-foreground">{doc.prop}</td>
                <td class="px-3 py-2 align-top text-muted-foreground">{doc.type}</td>
                <td class="px-3 py-2 align-top text-muted-foreground">{doc.default}</td>
                <td class="px-3 py-2 align-top text-muted-foreground">
                  {doc.required ? t("uiDocs.propRequiredYes") : t("uiDocs.propRequiredNo")}
                </td>
                <td class="px-3 py-2 align-top text-muted-foreground">{t(doc.descriptionKey)}</td>
              </tr>
            )}
          </For>
        </tbody>
      </table>
    </div>
  );
}

export function PropsSection(props: { title: string; note: string; tables: Array<PropsSectionTable> }) {
  return (
    <section class="mt-10 border-t border-border pt-8">
      <h2 class="text-xl font-semibold tracking-tight text-foreground">{props.title}</h2>
      <div class="mt-4 grid gap-6">
        <For each={props.tables}>
          {(table) => (
            <div class="grid gap-2">
              <Show when={table.label}>
                <h3 class="text-base font-semibold text-foreground">{table.label}</h3>
              </Show>
              <PropsTable rows={table.props} />
            </div>
          )}
        </For>
      </div>
      <p class="mt-4 text-xs leading-relaxed text-muted-foreground">{props.note}</p>
    </section>
  );
}
