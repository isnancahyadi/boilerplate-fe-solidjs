import { createComponent } from "solid-js";
import { render } from "solid-js/web";
import { describe, expect, it, onTestFinished } from "vitest";

import { Combobox, type ComboboxCollectionApi, type ComboboxItemType, type ComboboxProps } from "./index";

const items: Array<ComboboxItemType> = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Mango", value: "mango", disabled: true },
];

function mountCombobox<T>(props: Partial<ComboboxProps<T>> & { items?: Array<T> } = {}) {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const mountProps = {
    emptyText: "Tidak ada hasil",
    ...props,
    items: props.items ?? (items as Array<T>),
  };
  const dispose = render(() => createComponent(Combobox, mountProps as never), container);
  onTestFinished(() => {
    dispose();
    container.remove();
  });

  const requireElement = (selector: string, index = 0) => {
    const el = container.querySelectorAll<HTMLElement>(selector)[index];
    if (!el) throw new Error(`Element not found: ${selector} [${index}]`);
    return el;
  };

  const getInput = () => requireElement('[data-part="input"]') as HTMLInputElement;
  const getTrigger = () => requireElement('[data-part="trigger"]');
  const getClearTrigger = () => requireElement('[data-part="clear-trigger"]');
  // Content, item, dan empty dirender via Portal ke document.body — bukan container.
  const getContent = () => document.querySelector<HTMLElement>('[data-part="content"]');
  const getItems = () => Array.from(document.querySelectorAll<HTMLElement>('[data-part="item"]'));
  const getEmpty = () => document.querySelector<HTMLElement>('[data-part="empty"]');
  const getLabel = () => container.querySelector<HTMLElement>('[data-part="label"]');
  const getGroupLabels = () => Array.from(document.querySelectorAll<HTMLElement>('[data-part="item-group-label"]'));
  const getStatus = () => document.querySelector<HTMLElement>('[data-part="status"]');

  // Zag combobox machine mengharuskan elemen terfokus saat menerima klik;
  // browser nyata memfokuskan tombol saat klik, happy-dom tidak — kirim focusin manual.
  const clickElement = async (el: HTMLElement) => {
    el.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
    el.click();
    await new Promise((r) => setTimeout(r, 0));
  };

  const openCombobox = async () => {
    await clickElement(getTrigger());
  };

  const typeInput = async (text: string) => {
    const input = getInput();
    input.value = text;
    input.dispatchEvent(new Event("input", { bubbles: true }));
    await new Promise((r) => setTimeout(r, 0));
  };

  const clickItem = async (index: number) => {
    const item = getItems()[index];
    if (item) await clickElement(item);
  };

  return {
    getInput,
    getTrigger,
    getClearTrigger,
    getContent,
    getItems,
    getEmpty,
    getLabel,
    getGroupLabels,
    getStatus,
    openCombobox,
    typeInput,
    clickItem,
    clickElement,
  };
}

describe("Combobox (Dual-Scenario)", () => {
  describe("Positive Scenarios (Happy Path)", () => {
    it("[POS-01] klik trigger harus membuka popover dan merender seluruh item", async () => {
      const { getContent, getItems, openCombobox } = mountCombobox();

      await openCombobox();

      expect(getContent()?.dataset.state).toBe("open");
      expect(getItems()).toHaveLength(3);
      expect(getItems()[0]?.textContent).toContain("Apple");
      expect(getItems()[2]?.textContent).toContain("Mango");
    });

    it("[POS-02] mengetik di input harus memfilter item yang tampil", async () => {
      const { getItems, openCombobox, typeInput } = mountCombobox();

      await openCombobox();
      await typeInput("ap");

      const labels = getItems().map((item) => item.textContent ?? "");
      expect(labels.some((label) => label.includes("Apple"))).toBe(true);
      expect(labels.some((label) => label.includes("Banana"))).toBe(false);
    });

    it("[POS-03] klik item harus memilih nilai dan menampilkan label di input", async () => {
      const { getInput, openCombobox, clickItem } = mountCombobox();

      await openCombobox();
      await clickItem(0);

      expect(getInput().value).toContain("Apple");
    });

    it("[POS-04] prop label opsional harus merender teks label saat diberikan", async () => {
      const { getLabel, openCombobox } = mountCombobox({ label: "Buah" });

      expect(getLabel()?.textContent).toContain("Buah");

      await openCombobox();
      expect(getLabel()?.getAttribute("for") || getLabel()?.textContent).toBeTruthy();
    });

    it("[POS-05] prop limit harus membatasi jumlah item yang dirender", async () => {
      const { getItems, openCombobox } = mountCombobox({ limit: 2 });

      await openCombobox();

      expect(getItems()).toHaveLength(2);
    });

    it("[POS-06] prop groupBy harus merender item terkelompok dengan label group", async () => {
      type DemoItem = ComboboxItemType & { category: string };
      const groupedItems: Array<DemoItem> = [
        { label: "React", value: "react", category: "Frontend" },
        { label: "Solid", value: "solid", category: "Frontend" },
        { label: "Jest", value: "jest", category: "Testing" },
      ];
      const { getItems, getGroupLabels, openCombobox } = mountCombobox({
        items: groupedItems,
        groupBy: (item) => item.category,
      });

      await openCombobox();

      const labels = getGroupLabels().map((el) => el.textContent ?? "");
      expect(labels).toContain("Frontend");
      expect(labels).toContain("Testing");
      expect(getItems()).toHaveLength(3);
    });

    it("[POS-07] custom object harus terpetakan via itemToString & itemToValue", async () => {
      type Movie = { id: string; title: string };
      const movies: Array<Movie> = [
        { id: "m1", title: "Inception" },
        { id: "m2", title: "Matrix" },
      ];
      const { getInput, openCombobox, clickItem } = mountCombobox({
        items: movies,
        itemToString: (movie) => movie.title,
        itemToValue: (movie) => movie.id,
      });

      await openCombobox();
      await clickItem(0);

      expect(getInput().value).toContain("Inception");
    });

    it("[POS-08] renderItemText harus merender konten custom per item", async () => {
      const { getItems, openCombobox } = mountCombobox<ComboboxItemType>({
        renderItemText: (item) => <b>{`${item.label}!`}</b>,
      });

      await openCombobox();

      expect(getItems()[0]?.textContent).toContain("Apple!");
    });

    it("[POS-09] filter=false harus menonaktifkan filter internal (mode async)", async () => {
      const { getItems, openCombobox, typeInput } = mountCombobox({ filter: false });

      await openCombobox();
      await typeInput("zzz");

      expect(getItems()).toHaveLength(3);
    });

    it("[POS-10] collectionRef harus mengekspos mutasi collection (Dynamic/Creatable)", async () => {
      let api: ComboboxCollectionApi<ComboboxItemType> | undefined;
      const { getInput, getItems, openCombobox, clickItem } = mountCombobox<ComboboxItemType>({
        collectionRef: (ref) => {
          api = ref;
        },
      });

      api?.append({ label: "Kiwi", value: "kiwi" });
      api?.upsert("[[new]]", { label: "Pisang Baru", value: "[[new]]" });

      await openCombobox();
      expect(getItems()).toHaveLength(5);

      await clickItem(4);
      expect(getInput().value).toContain("Pisang Baru");
    });

    it("[POS-11] rehydrate harus menyinkronkan defaultValue ke input saat collection termuat", async () => {
      let api: ComboboxCollectionApi<ComboboxItemType> | undefined;
      const { getInput } = mountCombobox<ComboboxItemType>({
        items: [],
        defaultValue: ["apple"],
        rehydrate: true,
        collectionRef: (ref) => {
          api = ref;
        },
      });

      api?.set(items);
      await new Promise((r) => setTimeout(r, 0));

      expect(getInput().value).toContain("Apple");
    });

    it("[POS-12] mode multiple harus memungkinkan memilih dua nilai", async () => {
      const { getItems, openCombobox, clickItem } = mountCombobox({ multiple: true, closeOnSelect: false });

      await openCombobox();
      await clickItem(0);
      await clickItem(1);

      expect(getItems()[0]?.getAttribute("aria-selected")).toBe("true");
      expect(getItems()[1]?.getAttribute("aria-selected")).toBe("true");
    });

    it("[POS-13] itemAsChild harus merender item sebagai anchor link", async () => {
      const { openCombobox } = mountCombobox<ComboboxItemType>({
        itemAsChild: (item) => (itemProps) => <a href={`https://example.com/${item.value}`} {...itemProps()} />,
      });

      await openCombobox();

      const anchors = Array.from(document.querySelectorAll<HTMLAnchorElement>('a[data-part="item"]'));
      expect(anchors).toHaveLength(3);
      expect(anchors[0]?.getAttribute("href")).toBe("https://example.com/apple");
      expect(anchors[0]?.textContent).toContain("Apple");
    });

    it("[POS-14] loading harus merender status row dengan spinner", async () => {
      const { getStatus, openCombobox } = mountCombobox({ loading: true, loadingText: "Memuat..." });

      await openCombobox();

      expect(getStatus()?.textContent).toContain("Memuat...");
    });

    it("[POS-15] mode virtualized harus merender scroller dengan total size sesuai item", async () => {
      const manyItems: Array<ComboboxItemType> = Array.from({ length: 200 }, (_, i) => ({
        label: `Item ${i}`,
        value: `item-${i}`,
      }));
      const { openCombobox } = mountCombobox({ items: manyItems, virtualized: { estimateSize: 32 } });

      await openCombobox();

      // Item virtual ter-render oleh ResizeObserver browser (tidak tersedia di happy-dom);
      // yang bisa diverifikasi di lingkungan test: scroller + total size 200 * 32px.
      const scroller = document.querySelector<HTMLElement>('[data-part="content"] > div');
      expect(scroller).not.toBeNull();
      expect((scroller?.firstElementChild as HTMLElement | null)?.style.height).toBe("6400px");
    });
  });

  describe("Negative Scenarios (Unhappy Path & Boundary)", () => {
    it("[NEG-01] teks tanpa hasil harus menyembunyikan item dan menampilkan pesan kosong", async () => {
      const { getItems, getEmpty, openCombobox, typeInput } = mountCombobox();

      await openCombobox();
      await typeInput("zzz");

      expect(getItems()).toHaveLength(0);
      expect(getEmpty()?.textContent).toContain("Tidak ada hasil");
    });

    it("[NEG-02] klik item disabled tidak boleh memilih nilai", async () => {
      const { getInput, getItems, openCombobox, clickItem } = mountCombobox();

      await openCombobox();
      expect(getItems()[2]?.getAttribute("aria-disabled")).toBe("true");

      await clickItem(2);

      expect(getInput().value).not.toContain("Mango");
    });

    it("[NEG-03] klik clear trigger harus mengosongkan nilai terpilih", async () => {
      const { getInput, getClearTrigger, openCombobox, clickItem, clickElement } = mountCombobox();

      await openCombobox();
      await clickItem(0);
      expect(getInput().value).toContain("Apple");

      await clickElement(getClearTrigger());

      expect(getInput().value).not.toContain("Apple");
    });

    it("[NEG-04] tanpa prop label, elemen label tidak boleh dirender", async () => {
      const { getLabel } = mountCombobox();

      expect(getLabel()).toBeNull();
    });

    it("[NEG-05] isItemDisabled kustom harus menonaktifkan item", async () => {
      const simpleItems: Array<ComboboxItemType> = [
        { label: "Satu", value: "satu" },
        { label: "Dua", value: "dua" },
      ];
      const { getInput, getItems, openCombobox, clickItem } = mountCombobox<ComboboxItemType>({
        items: simpleItems,
        isItemDisabled: (item) => item.value === "dua",
      });

      await openCombobox();
      expect(getItems()[1]?.getAttribute("aria-disabled")).toBe("true");

      await clickItem(1);
      expect(getInput().value).not.toContain("Dua");
    });

    it("[NEG-06] filter kustom startsWith harus memfilter ketat dan menampilkan empty state", async () => {
      const startsWith = (itemText: string, filterText: string) =>
        itemText.toLowerCase().startsWith(filterText.toLowerCase());
      const { getItems, getEmpty, openCombobox, typeInput } = mountCombobox({ filter: startsWith });

      await openCombobox();
      await typeInput("an");

      expect(getItems()).toHaveLength(0);
      expect(getEmpty()?.textContent).toContain("Tidak ada hasil");
    });
  });
});
