import { createComponent } from "solid-js";
import { render } from "solid-js/web";
import { describe, expect, it, onTestFinished } from "vitest";

import { Avatar, type AvatarProps } from "./index";

function mountAvatar(props: Partial<AvatarProps> = {}) {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const dispose = render(() => createComponent(Avatar, props), container);
  onTestFinished(() => {
    dispose();
    container.remove();
  });

  const getRoot = () => {
    const el = container.querySelector<HTMLElement>('[data-part="root"]');
    if (!el) throw new Error('Element not found: [data-part="root"]');
    return el;
  };
  const getFallback = () => container.querySelector<HTMLElement>('[data-part="fallback"]');
  const getImage = () => container.querySelector<HTMLElement>('[data-part="image"]');

  return { getRoot, getFallback, getImage };
}

describe("Avatar (Dual-Scenario)", () => {
  describe("Positive Scenarios (Happy Path)", () => {
    it('[POS-01] render fallback text dengan alt default "avatar"', () => {
      const { getRoot, getFallback, getImage } = mountAvatar({ fallback: "jd" });

      expect(getRoot()).toBeTruthy();
      expect(getFallback()?.textContent).toBe("jd");
      expect(getImage()?.getAttribute("alt")).toBe("avatar");
    });

    it("[POS-02] classes custom diterapkan pada root, fallback, dan image", () => {
      const { getRoot, getFallback, getImage } = mountAvatar({
        fallback: "ab",
        classes: {
          root: "size-16",
          fallback: "text-xl",
          image: "grayscale",
        },
      });

      expect(getRoot().className).toContain("size-16");
      expect(getRoot().className).toContain("rounded-full");
      expect(getFallback()?.className).toContain("text-xl");
      expect(getImage()?.className).toContain("grayscale");
    });

    it("[POS-03] props tambahan Ark UI diteruskan ke root", () => {
      const { getRoot } = mountAvatar({ fallback: "x", id: "avatar-test" });

      // Zag menambahkan prefix scope pada id (mis. "avatar:avatar-test")
      expect(getRoot().id).toContain("avatar-test");
    });
  });

  describe("Negative Scenarios (Unhappy Path & Boundary)", () => {
    it("[NEG-01] tanpa fallback, part fallback tidak dirender", () => {
      const { getRoot, getFallback } = mountAvatar();

      expect(getRoot()).toBeTruthy();
      expect(getFallback()).toBeNull();
    });

    it("[NEG-02] tanpa src, fallback tetap tampil sebagai pengganti gambar", () => {
      const { getFallback, getImage } = mountAvatar({ fallback: "no-src" });

      expect(getImage()?.getAttribute("src")).toBeNull();
      expect(getFallback()?.textContent).toBe("no-src");
    });

    it("[NEG-03] fallback berupa JSX.Element tetap dirender", () => {
      const { getFallback } = mountAvatar({
        fallback: <span data-testid="custom-fallback">JSX</span>,
      });

      expect(getFallback()?.querySelector('[data-testid="custom-fallback"]')?.textContent).toBe("JSX");
    });
  });
});
