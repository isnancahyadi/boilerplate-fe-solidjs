import { render } from "solid-js/web";
import { describe, expect, it, onTestFinished } from "vitest";

import { Checkbox, CheckboxGroup, type CheckboxGroupProps, type CheckboxProps } from "./index";

function mountCheckbox(props: Partial<CheckboxProps> = {}) {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const dispose = render(() => <Checkbox label="Label Checkbox" {...props} />, container);
  onTestFinished(() => {
    dispose();
    container.remove();
  });

  const requireElement = (selector: string) => {
    const el = container.querySelector<HTMLElement>(selector);
    if (!el) throw new Error(`Element not found: ${selector}`);
    return el;
  };

  const getRoot = () => requireElement('[data-part="root"]');
  const getControl = () => requireElement('[data-part="control"]');
  const getHiddenInput = () => requireElement('input[type="checkbox"]') as HTMLInputElement;

  const click = async () => {
    const control = getControl();
    control.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
    control.click();
    await new Promise((r) => setTimeout(r, 0));
  };

  return { getRoot, getControl, getHiddenInput, click };
}

describe("Checkbox (Dual-Scenario)", () => {
  describe("Positive Scenarios (Happy Path)", () => {
    it("[POS-01] klik pada control harus mengubah state unchecked menjadi checked", async () => {
      const { getRoot, getControl, getHiddenInput, click } = mountCheckbox();

      expect(getRoot().dataset.state).toBe("unchecked");

      await click();

      expect(getRoot().dataset.state).toBe("checked");
      expect(getControl().dataset.state).toBe("checked");
      expect(getHiddenInput().checked).toBe(true);
    });

    it("[POS-02] prop defaultChecked harus dirender dalam state checked sejak awal", () => {
      const { getRoot, getHiddenInput } = mountCheckbox({ defaultChecked: true });

      expect(getRoot().dataset.state).toBe("checked");
      expect(getHiddenInput().checked).toBe(true);
    });

    it("[POS-03] state indeterminate harus menampilkan ikon minus dengan data-state indeterminate", () => {
      const { getRoot, getControl, getHiddenInput } = mountCheckbox({ checked: "indeterminate" });

      expect(getRoot().dataset.state).toBe("indeterminate");
      expect(getControl().dataset.state).toBe("indeterminate");
      expect(getHiddenInput().indeterminate).toBe(true);
    });

    it("[POS-04] label berupa fungsi harus menerima state checkbox via Context", async () => {
      const container = document.createElement("div");
      document.body.appendChild(container);
      const dispose = render(
        () => <Checkbox label={(state) => `State: ${String(state().checked)}`} defaultChecked />,
        container,
      );
      onTestFinished(() => {
        dispose();
        container.remove();
      });

      const label = container.querySelector<HTMLElement>('[data-part="label"]');
      expect(label?.textContent).toContain("State: true");
    });
  });

  describe("Negative Scenarios (Unhappy Path & Boundary)", () => {
    it("[NEG-01] klik kedua pada checkbox yang ter-checked harus mengembalikan ke unchecked", async () => {
      const { getRoot, getHiddenInput, click } = mountCheckbox({ defaultChecked: true });

      expect(getRoot().dataset.state).toBe("checked");

      await click();

      expect(getRoot().dataset.state).toBe("unchecked");
      expect(getHiddenInput().checked).toBe(false);
    });

    it("[NEG-02] checkbox disabled tidak boleh bisa di-toggle", async () => {
      const { getRoot, getHiddenInput, click } = mountCheckbox({ disabled: true });

      await click();

      expect(getRoot().dataset.state).toBe("unchecked");
      expect(getHiddenInput().checked).toBe(false);
    });

    it("[NEG-03] prop invalid harus menerapkan atribut data-invalid pada root", () => {
      const { getRoot } = mountCheckbox({ invalid: true });

      expect(getRoot().hasAttribute("data-invalid")).toBe(true);
    });
  });
});

const GROUP_ITEMS = [
  { value: "react", label: "React" },
  { value: "solid", label: "Solid" },
  { value: "vue", label: "Vue", disabled: true },
];

function mountCheckboxGroup(props: Partial<CheckboxGroupProps> = {}) {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const dispose = render(
    () => <CheckboxGroup name="framework" {...props} items={props.items ?? GROUP_ITEMS} />,
    container,
  );
  onTestFinished(() => {
    dispose();
    container.remove();
  });

  const getRoot = () => {
    const el = container.querySelector<HTMLElement>('[data-part="group"]');
    if (!el) throw new Error('Element not found: [data-part="group"]');
    return el;
  };
  const getItemInputs = () => Array.from(container.querySelectorAll<HTMLInputElement>('input[type="checkbox"]'));
  const getItemLabels = () => Array.from(container.querySelectorAll<HTMLElement>('[data-part="label"]'));

  const clickItem = async (index: number) => {
    const control = container.querySelectorAll<HTMLElement>('[data-part="control"]')[index];
    control.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
    control.click();
    await new Promise((r) => setTimeout(r, 0));
  };

  return { getRoot, getItemInputs, getItemLabels, clickItem };
}

describe("CheckboxGroup (Dual-Scenario)", () => {
  describe("Positive Scenarios (Happy Path)", () => {
    it("[POS-01] klik item group harus toggle dan nilai masuk ke hidden input group", async () => {
      const { getItemInputs, clickItem } = mountCheckboxGroup();

      await clickItem(0);

      expect(getItemInputs()[0]?.checked).toBe(true);
    });

    it("[POS-02] defaultValue harus merender item ter-check sejak awal", () => {
      const { getItemInputs } = mountCheckboxGroup({ defaultValue: ["react"] });

      expect(getItemInputs()[0]?.checked).toBe(true);
      expect(getItemInputs()[1]?.checked).toBe(false);
    });
  });

  describe("Negative Scenarios (Unhappy Path & Boundary)", () => {
    it("[NEG-01] item disabled dalam group tidak boleh bisa di-toggle", async () => {
      const { getItemInputs, clickItem } = mountCheckboxGroup();

      await clickItem(2);

      expect(getItemInputs()[2]?.checked).toBe(false);
    });

    it("[NEG-02] maxSelectedValues harus men-disable item lain setelah limit tercapai", async () => {
      const { getItemInputs, clickItem } = mountCheckboxGroup({ maxSelectedValues: 1 });

      await clickItem(0);
      expect(getItemInputs()[0]?.checked).toBe(true);
      expect(getItemInputs()[1]?.disabled).toBe(true);

      await clickItem(1);
      expect(getItemInputs()[1]?.checked).toBe(false);
    });
  });

  describe("Boundary: Label fungsi via Context", () => {
    it("[POS-03] label item berupa fungsi harus menerima state checkbox item terkait", () => {
      const { getItemLabels } = mountCheckboxGroup({
        items: [
          { value: "react", label: "React" },
          { value: "solid", label: (state) => `Solid: ${String(state().checked)}` },
        ],
      });

      const labels = getItemLabels();
      expect(labels[0]?.textContent).toBe("React");
      expect(labels[1]?.textContent).toContain("Solid: false");
    });
  });
});
