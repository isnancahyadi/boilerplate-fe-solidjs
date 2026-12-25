import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

import enUiDocs from "~/locales/en/ui-docs.json";
import idUiDocs from "~/locales/id/ui-docs.json";

import { ACCORDION_PROPS } from "~/features/ui-docs/components/accordion/accordion.props";
import { AVATAR_PROPS } from "~/features/ui-docs/components/avatar/avatar.props";
import { CHECKBOX_GROUP_PROPS, CHECKBOX_PROPS } from "~/features/ui-docs/components/checkbox/checkbox.props";
import { COMBOBOX_PROPS } from "~/features/ui-docs/components/combobox/combobox.props";

type PropsSubtree = Record<string, unknown>;

function propsSubtree(dict: unknown): PropsSubtree {
  const props = (dict as Record<string, unknown>).props;
  if (!props || typeof props !== "object") throw new Error("Subtree `props` tidak ada di ui-docs.json");
  return props as PropsSubtree;
}

function assertDescriptionExists(component: string, prop: string, dict: PropsSubtree, locale: string) {
  const componentEntries = dict[component];
  if (!componentEntries || typeof componentEntries !== "object") {
    throw new Error(`Subtree \`props.${component}\` tidak ada di locale ${locale}`);
  }
  if (!(prop in (componentEntries as Record<string, unknown>))) {
    throw new Error(`Key \`props.${component}.${prop}\` tidak ada di locale ${locale}`);
  }
}

function parseReadmePropNames(path: string, heading: string): Array<string> {
  const lines = readFileSync(path, "utf8").split("\n");
  const headingIndex = lines.findIndex((line) => line.trim().startsWith("#") && line.includes(heading));
  if (headingIndex === -1) throw new Error(`Heading "${heading}" tidak ditemukan di ${path}`);

  const names: Array<string> = [];
  for (const line of lines.slice(headingIndex + 1)) {
    const trimmed = line.trim();
    if (trimmed.startsWith("|")) {
      names.push(
        trimmed
          .split(/(?<!\\)\|/)[1]
          ?.trim()
          .replaceAll("\\|", "|")
          .replaceAll("`", "") ?? "",
      );
      continue;
    }
    if (trimmed === "" || trimmed.startsWith(">")) continue;
    break;
  }
  return names.filter((name, index) => index >= 2 && name.length > 0);
}

const UI_DIR = resolve(import.meta.dirname, "../../../components/ui");
const EN_PROPS = propsSubtree(enUiDocs);
const ID_PROPS = propsSubtree(idUiDocs);

function expectPropsMatchReadme(component: string, docs: Array<PropDocLike>, headings: Array<string>) {
  const readmeNames = headings.flatMap((heading) =>
    parseReadmePropNames(resolve(UI_DIR, component, "README.md"), heading),
  );
  const docsNames = docs.map((doc) => doc.prop);
  expect(readmeNames).toEqual(docsNames);
}

interface PropDocLike {
  prop: string;
  descriptionKey: string;
}

function expectLocaleKeysComplete(component: string, docs: Array<PropDocLike>) {
  for (const doc of docs) {
    assertDescriptionExists(component, doc.prop, EN_PROPS, "en");
    assertDescriptionExists(component, doc.prop, ID_PROPS, "id");
  }
}

describe("Docs UI props data tersinkron dengan README & locale", () => {
  it("accordion: nama prop README === data Docs UI", () => {
    expectPropsMatchReadme("accordion", ACCORDION_PROPS, ["Props Lokal Wrapper"]);
  });

  it("avatar: nama prop README === data Docs UI", () => {
    expectPropsMatchReadme("avatar", AVATAR_PROPS, ["Props Lokal Wrapper"]);
  });

  it("checkbox: nama prop README (Checkbox + CheckboxGroup) === data Docs UI", () => {
    expectPropsMatchReadme(
      "checkbox",
      [...CHECKBOX_PROPS, ...CHECKBOX_GROUP_PROPS],
      ["Props Lokal Wrapper", "Props `CheckboxGroup`"],
    );
  });

  it("combobox: nama prop README === data Docs UI", () => {
    expectPropsMatchReadme("combobox", COMBOBOX_PROPS, ["Props Lokal Wrapper"]);
  });

  it("setiap deskripsi prop ada di locale en & id", () => {
    expectLocaleKeysComplete("accordion", ACCORDION_PROPS);
    expectLocaleKeysComplete("avatar", AVATAR_PROPS);
    expectLocaleKeysComplete("checkbox", CHECKBOX_PROPS);
    expectLocaleKeysComplete("checkboxGroup", CHECKBOX_GROUP_PROPS);
    expectLocaleKeysComplete("combobox", COMBOBOX_PROPS);
  });

  it("nilai deskripsi di en & id tidak kosong", () => {
    const all = [...ACCORDION_PROPS, ...AVATAR_PROPS, ...CHECKBOX_PROPS, ...CHECKBOX_GROUP_PROPS, ...COMBOBOX_PROPS];
    expect(all.length).toBeGreaterThan(0);
    for (const doc of all) {
      const component = doc.descriptionKey.replace("uiDocs.props.", "").split(".")[0];
      const enValue = (EN_PROPS[component] as Record<string, unknown>)[doc.prop];
      const idValue = (ID_PROPS[component] as Record<string, unknown>)[doc.prop];
      expect(String(enValue).trim()).not.toBe("");
      expect(String(idValue).trim()).not.toBe("");
    }
  });
});
