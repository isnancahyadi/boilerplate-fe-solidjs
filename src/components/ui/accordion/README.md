# Accordion

Primitif accordion vertical/horizontal berbasis **Ark UI** (`@ark-ui/solid/accordion`) + Tailwind v4 + CVA-style class map. State machine, aksesibilitas WAI-ARIA, dan animasi buka/tutup ditangani otomatis.

- **Sumber**: `src/components/ui/accordion/index.tsx`
- **Referensi Ark UI**: [`https://ark-ui.com/llms.txt/components/accordion?framework=solid`](https://ark-ui.com/llms.txt/components/accordion?framework=solid)

---

## Props Lokal Wrapper

> `items` & `classes` adalah props custom wrapper; props lainnya (passthrough `AccordionArk.RootBaseProps`) diteruskan langsung ke `Accordion.Root`.

| Prop            | Tipe                                     | Default      | Wajib | Deskripsi                                                                                                                                                                                                              |
| :-------------- | :--------------------------------------- | :----------- | :---- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `items`         | `Array<AccordionItemType>`               | —            | Ya    | Daftar item accordion: `{ value, title, content, disabled? }` — `value` identitas unik item, `title` judul trigger, `content` isi konten (bentuk fungsi menerima `AccordionItemState`), `disabled` menonaktifkan item. |
| `classes`       | `AccordionClass`                         | `{}`         | Tidak | Override class per part: `root`, `item`, `trigger`, `indicator`, `content`, `body`.                                                                                                                                    |
| `collapsible`   | `boolean`                                | `false`      | Tidak | Apakah item accordion bisa ditutup kembali setelah terbuka.                                                                                                                                                            |
| `defaultValue`  | `Array<string>`                          | `undefined`  | Tidak | Nilai awal item yang terbuka (uncontrolled).                                                                                                                                                                           |
| `disabled`      | `boolean`                                | `undefined`  | Tidak | Menonaktifkan seluruh item accordion.                                                                                                                                                                                  |
| `ids`           | `ElementIds`                             | `undefined`  | Tidak | Id elemen dalam accordion. Berguna untuk komposisi.                                                                                                                                                                    |
| `lazyMount`     | `boolean`                                | `false`      | Tidak | Menunda render konten hingga item pertama kali dibuka (di-wrapper di-set `true` secara default).                                                                                                                       |
| `multiple`      | `boolean`                                | `false`      | Tidak | Apakah beberapa item bisa terbuka bersamaan (di-wrapper di-set `true` secara default).                                                                                                                                 |
| `onFocusChange` | `(details: FocusChangeDetails) => void`  | `undefined`  | Tidak | Callback saat item yang difokuskan berubah.                                                                                                                                                                            |
| `onValueChange` | `(details: ValueChangeDetails) => void`  | `undefined`  | Tidak | Callback saat state buka/tutup item berubah.                                                                                                                                                                           |
| `orientation`   | `'horizontal' \| 'vertical'`             | `'vertical'` | Tidak | Orientasi accordion (horizontal: trigger di sisi kiri, konten melebar ke kanan).                                                                                                                                       |
| `unmountOnExit` | `boolean`                                | `false`      | Tidak | Unmount konten saat item ditutup (cocok dipadukan dengan `lazyMount` untuk hemat resource).                                                                                                                            |
| `value`         | `Array<string>`                          | `undefined`  | Tidak | Nilai terkontrol dari item yang terbuka (controlled).                                                                                                                                                                  |
| `asChild`       | `(props: ParentProps<'div'>) => Element` | `undefined`  | Tidak | Render elemen anak sebagai elemen default, menggabungkan props dan perilaku.                                                                                                                                           |

> **Default perilaku**: `lazyMount: true` dan `multiple: true` (bisa buka beberapa item sekaligus). Kirim `multiple={false}` untuk mode satu item terbuka.

**Data attributes pada root**: `data-scope="accordion"`, `data-part="root"`, `data-orientation`.

---

## Contoh Penggunaan

```tsx
import { Accordion } from "~/components/ui/accordion";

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
/>;
```

### Konten dinamis per state item

```tsx
<Accordion
  items={[
    {
      value: "status",
      title: "Item state",
      content: (state) => <span>isOpen: {String(state().isOpen)}</span>,
    },
  ]}
/>;
```

### Single-open + collapsible (uncontrolled)

```tsx
<Accordion multiple={false} collapsible defaultValue={["ark-ui"]} items={[...]} />
```

### Controlled

```tsx
import { createSignal } from "solid-js";

const [value, setValue] = createSignal<Array<string>>([]);

<Accordion
  multiple={false}
  collapsible
  value={value()}
  onValueChange={(details) => setValue(details.value)}
  items={[...]}
/>;
```

### Orientasi horizontal

```tsx
<Accordion orientation="horizontal" defaultValue={["ark-ui"]} items={[...]} />
```

### Unmount konten saat ditutup (hemat resource)

```tsx
<Accordion lazyMount unmountOnExit items={[...]} />
```

### Override class per part

```tsx
<Accordion
  items={[...]}
  classes={{ trigger: "text-lg", body: "px-4" }}
/>
```

---

## Aksesibilitas & Keyboard

Komponen mengikuti [WAI-ARIA Accordion pattern](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/).

| Tombol                | Perilaku                                          |
| :-------------------- | :------------------------------------------------ |
| `Space`/`Enter`       | Membuka item yang sedang fokus dan tertutup.      |
| `Tab` / `Shift + Tab` | Pindah ke elemen fokusabel berikutnya/sebelumnya. |
| `ArrowDown`           | Fokus ke trigger berikutnya.                      |
| `ArrowUp`             | Fokus ke trigger sebelumnya.                      |
| `Home`                | Fokus ke trigger pertama.                         |
| `End`                 | Fokus ke trigger terakhir.                        |
