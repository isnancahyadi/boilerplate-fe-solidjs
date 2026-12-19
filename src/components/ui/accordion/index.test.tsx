import { createComponent } from "solid-js";
import { render } from "solid-js/web";
import { describe, expect, it, onTestFinished } from "vitest";

import { Accordion, type AccordionItemType, type AccordionProps } from "./index";

const items: Array<AccordionItemType> = [
  { value: "one", title: "Panel Satu", content: "Konten Panel Satu" },
  { value: "two", title: "Panel Dua", content: "Konten Panel Dua" },
  { value: "three", title: "Panel Tiga", content: "Konten Panel Tiga", disabled: true },
];

function mountAccordion(props: Partial<AccordionProps> = {}) {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const dispose = render(() => createComponent(Accordion, { items, ...props }), container);
  onTestFinished(() => {
    dispose();
    container.remove();
  });

  const requireElement = (selector: string, index: number) => {
    const el = container.querySelectorAll<HTMLElement>(selector)[index];
    if (!el) throw new Error(`Element not found: ${selector} [${index}]`);
    return el;
  };

  const getTrigger = (index: number) => requireElement('[data-part="item-trigger"]', index);
  const getContent = (index: number) => requireElement('[data-part="item-content"]', index);
  const getContents = () => Array.from(container.querySelectorAll<HTMLElement>('[data-part="item-content"]'));

  // Zag accordion machine hanya memproses TRIGGER.CLICK pada state "focused";
  // browser nyata memfokuskan tombol saat klik, happy-dom tidak — kirim focusin manual.
  const clickTrigger = async (index: number) => {
    getTrigger(index).dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
    getTrigger(index).click();
    await new Promise((r) => setTimeout(r, 0));
  };

  return { getTrigger, getContent, getContents, clickTrigger };
}

describe("Accordion (Dual-Scenario)", () => {
  describe("Positive Scenarios (Happy Path)", () => {
    it("[POS-01] klik trigger harus membuka konten item terkait", async () => {
      const { getContent, clickTrigger } = mountAccordion();

      await clickTrigger(0);

      expect(getContent(0).dataset.state).toBe("open");
      expect(getContent(0).textContent).toContain("Konten Panel Satu");
    });

    it("[POS-02] mode multiple (default) harus memungkinkan beberapa item terbuka bersamaan", async () => {
      const { getTrigger, getContents, clickTrigger } = mountAccordion();

      await clickTrigger(0);
      await clickTrigger(1);

      expect(getTrigger(0).getAttribute("aria-expanded")).toBe("true");
      expect(getTrigger(1).getAttribute("aria-expanded")).toBe("true");
      expect(getContents()).toHaveLength(2);
      for (const content of getContents()) {
        expect(content.hasAttribute("hidden")).toBe(false);
      }
      expect(getContents()[0]?.textContent).toContain("Konten Panel Satu");
      expect(getContents()[1]?.textContent).toContain("Konten Panel Dua");
    });
  });

  describe("Negative Scenarios (Unhappy Path & Boundary)", () => {
    it("[NEG-01] klik trigger item yang sudah terbuka harus menutup kontennya", async () => {
      const { getContent, clickTrigger } = mountAccordion();

      await clickTrigger(0);
      expect(getContent(0).dataset.state).toBe("open");

      await clickTrigger(0);
      expect(getContent(0).dataset.state).toBe("closed");
    });

    it("[NEG-02] klik trigger item disabled tidak boleh membuka konten", async () => {
      const { getContents, clickTrigger } = mountAccordion();

      await clickTrigger(2);

      const content = getContents()[2];
      expect(content?.dataset.state).not.toBe("open");
      expect(content?.textContent ?? "").not.toContain("Konten Panel Tiga");
    });
  });

  describe("Boundary: Horizontal Orientation", () => {
    it("[POS-03] orientasi horizontal harus tetap buka/tutup konten dengan benar", async () => {
      const { getTrigger, getContent, clickTrigger } = mountAccordion({ orientation: "horizontal" });

      expect(getTrigger(0).closest<HTMLElement>('[data-scope="accordion"]')?.dataset.orientation).toBe("horizontal");

      await clickTrigger(0);
      expect(getContent(0).dataset.state).toBe("open");
      expect(getContent(0).textContent).toContain("Konten Panel Satu");

      await clickTrigger(0);
      expect(getContent(0).dataset.state).toBe("closed");
    });
  });
});
