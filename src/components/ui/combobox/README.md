# Combobox

Primitif combobox (input + select + filter pencarian) berbasis **Ark UI** (`@ark-ui/solid/combobox` + `@ark-ui/solid/locale`) + Tailwind v4. State machine, aksesibilitas WAI-ARIA, filter client-side, dan animasi buka/tutup ditangani otomatis. Wrapper bersifat **generic** (`Combobox<T>`, default `T = ComboboxItemType`) dan backward compatible.

- **Sumber**: `src/components/ui/combobox/index.tsx`
- **Referensi Ark UI**: [`https://ark-ui.com/llms.txt/components/combobox?framework=solid`](https://ark-ui.com/llms.txt/components/combobox?framework=solid)

---

## Props Lokal Wrapper

> `items`, `label`, `placeholder`, `emptyText`, `loadingText`, `filter`, `limit`, `groupBy`, `itemToString`, `itemToValue`, `isItemDisabled`, `renderItemText`, `itemAsChild`, `collectionRef`, `rehydrate`, `virtualized`, `children` & `classes` adalah props custom wrapper; props lainnya (passthrough `ComboboxArk.RootBaseProps<T>`) diteruskan langsung ke `Combobox.Root`.

| Prop                 | Tipe                                                    | Default         | Wajib | Deskripsi                                                                                                                                                                                  |
| :------------------- | :------------------------------------------------------ | :-------------- | :---- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `items`              | `Array<T>`                                              | —               | Ya    | Daftar opsi. Default `T = ComboboxItemType` (`{ label, value, disabled? }`).                                                                                                               |
| `label`              | `string \| JSX.Element`                                 | —               | Tidak | Label opsional di atas control (part `Combobox.Label`); tidak dirender bila tidak diberikan.                                                                                               |
| `placeholder`        | `string`                                                | —               | Tidak | Placeholder input.                                                                                                                                                                         |
| `emptyText`          | `string \| JSX.Element`                                 | —               | Tidak | Teks di `Combobox.Empty` saat hasil filter kosong (isi dari locale konsumen via `t()`).                                                                                                    |
| `loadingText`        | `string \| JSX.Element`                                 | —               | Tidak | Teks status loading berdampingan spinner (mode Async Search).                                                                                                                              |
| `filter`             | `(itemText, filterText, item) => boolean \| false`      | `contains`      | Tidak | Filter kustom (mis. `startsWith` untuk Inline Autocomplete). `false` = matikan filter internal (mode Async Search).                                                                        |
| `limit`              | `number`                                                | —               | Tidak | Batas maksimum item yang dirender (Limit Results).                                                                                                                                         |
| `groupBy`            | `(item, index) => string`                               | —               | Tidak | Kelompokkan item; wrapper merender `ItemGroup` + `ItemGroupLabel` otomatis.                                                                                                                |
| `itemToString`       | `(item: T) => string`                                   | `item.label`    | Tidak | Mapping teks tampilan (Custom Object).                                                                                                                                                     |
| `itemToValue`        | `(item: T) => string`                                   | `item.value`    | Tidak | Mapping nilai terpilih (Custom Object).                                                                                                                                                    |
| `isItemDisabled`     | `(item: T) => boolean`                                  | `item.disabled` | Tidak | Mapping item disabled (Custom Object).                                                                                                                                                     |
| `renderItemText`     | `(item: T, ctx: { inputValue: string }) => JSX.Element` | —               | Tidak | Konten custom per item (Highlight Text, subtitle 2 baris, dll.).                                                                                                                           |
| `itemAsChild`        | `(item: T) => (props) => JSX.Element`                   | —               | Tidak | Render item sebagai elemen lain via Ark `asChild` (Links).                                                                                                                                 |
| `collectionRef`      | `(api: ComboboxCollectionApi<T>) => void`               | —               | Tidak | Ekspos API collection (`set/append/prepend/upsert/update/remove/move/reset/clear`) untuk Dynamic & Creatable.                                                                              |
| `rehydrate`          | `boolean`                                               | `false`         | Tidak | Sinkronkan `defaultValue`/`value` ke input saat collection termuat belakangan (Rehydrate).                                                                                                 |
| `virtualized`        | `{ estimateSize?: number; overscan?: number }`          | —               | Tidak | Aktifkan virtualisasi daftar (`@tanstack/solid-virtual`) untuk list besar. Pasangan wajib: `scrollToIndexFn` otomatis di-handle.                                                           |
| `children`           | `JSX.Element`                                           | —               | Tidak | Slot bebas di dalam Root sebelum control (Context, tags multiple, elemen custom).                                                                                                          |
| `classes`            | `ComboboxClass`                                         | `{}`            | Tidak | Override class per part: `root`, `label`, `control`, `input`, `trigger`, `clearTrigger`, `content`, `itemGroup`, `itemGroupLabel`, `item`, `itemText`, `itemIndicator`, `status`, `empty`. |
| `multiple`           | `boolean`                                               | `false`         | Tidak | Selection ganda (Multiple Selection).                                                                                                                                                      |
| `value`              | `Array<string>`                                         | `undefined`     | Tidak | Nilai terkontrol (controlled).                                                                                                                                                             |
| `defaultValue`       | `Array<string>`                                         | `undefined`     | Tidak | Nilai awal (uncontrolled).                                                                                                                                                                 |
| `onValueChange`      | `(details: ValueChangeDetails) => void`                 | `undefined`     | Tidak | Callback saat nilai terpilih berubah.                                                                                                                                                      |
| `onInputValueChange` | `(details: InputValueChangeDetails) => void`            | `undefined`     | Tidak | Callback saat teks input berubah (dipanggil setelah filter internal).                                                                                                                      |
| `inputBehavior`      | `'autohighlight' \| 'autocomplete'`                     | `undefined`     | Tidak | Auto Highlight / Inline Autocomplete.                                                                                                                                                      |
| `disabled`           | `boolean`                                               | `undefined`     | Tidak | Menonaktifkan seluruh combobox.                                                                                                                                                            |
| `selectionBehavior`  | `'set' \| 'clear' \| 'preserve'`                        | `'set'`         | Tidak | Perilaku selection saat item diklik.                                                                                                                                                       |
| `closeOnSelect`      | `boolean`                                               | `true`          | Tidak | Menutup popover setelah memilih item (`false` untuk pilih beberapa cepat).                                                                                                                 |
| `loading`            | `boolean`                                               | `undefined`     | Tidak | State loading (Async Search); wrapper merender status row + spinner.                                                                                                                       |
| `allowCustomValue`   | `boolean`                                               | `undefined`     | Tidak | Perbolehkan nilai di luar daftar (Creatable).                                                                                                                                              |
| `scrollToIndexFn`    | `(details) => void`                                     | `undefined`     | Tidak | Dikekspos untuk virtualisasi (otomatis saat `virtualized` aktif).                                                                                                                          |

> **Catatan `collectionRef` (sifat imperatif)**: callback hanya dipanggil **satu kali** saat mount (via `onMount`), sesuai konvensi handle imperatif di SolidJS. Objek API yang diterima tetap **reaktif** — state di baliknya adalah signal, jadi mutasi via `api.set(...)` dsb. langsung memicu update UI. Namun bila konsumen mengganti prop `collectionRef` dengan fungsi lain setelah mount, handle **tidak** ikut ter-update. Jika butuh akses lintas-komponen yang dinamis, simpan API di signal/store milik konsumen dan akses dari sana.

Filter internal default: `useFilter({ sensitivity: "base" })().contains`, dijalankan pada setiap perubahan input; callback `onInputValueChange` milik konsumen tetap dipanggil setelah filter internal.

---

## Kemampuan & Contoh Penggunaan

### Dasar

```tsx
import { Combobox } from "~/components/ui/combobox";

<Combobox
  label="Framework"
  items={[
    { label: "React", value: "react" },
    { label: "Solid", value: "solid" },
    { label: "Vue", value: "vue", disabled: true },
  ]}
  placeholder={t("placeholder.select")}
  emptyText={t("uiDocs.comboboxEmpty")}
/>;
```

### Auto Highlight & Inline Autocomplete

```tsx
<Combobox items={ITEMS} inputBehavior="autohighlight" />
<Combobox items={ITEMS} inputBehavior="autocomplete" filter={(a, b) => a.toLowerCase().startsWith(b.toLowerCase())} />
```

### Grouping

```tsx
<Combobox
  items={[
    { label: "React", value: "react", category: "Frontend" },
    { label: "Jest", value: "jest", category: "Testing" },
  ]}
  groupBy={(item) => item.category}
/>;
```

### Multiple Selection (controlled) + slot children

```tsx
import { Combobox, useComboboxContext } from "~/components/ui/combobox";
import { For, createSignal } from "solid-js";

const [skills, setSkills] = createSignal<Array<string>>([]);

<Combobox
  multiple
  items={SKILL_ITEMS}
  value={skills()}
  onValueChange={(details) => setSkills(details.value)}
  emptyText={t("uiDocs.comboboxEmpty")}
>
  <ComboboxContextSlot>
    {(ctx) => (
      <div class="flex flex-wrap gap-2">
        <For each={ctx().selectedItems}>
          {(item) => <span class="rounded-sm bg-surface-secondary px-2 py-1 text-xs font-medium">{item.label}</span>}
        </For>
      </div>
    )}
  </ComboboxContextSlot>
</Combobox>;
```

> Re-export `ComboboxContextSlot` = `ComboboxArk.Context` untuk mengakses state (`selectedItems`, `valueAsString`, `inputValue`, dll.) di dalam slot `children`.

### Links

```tsx
<Combobox
  items={LINK_ITEMS}
  selectionBehavior="preserve"
  itemAsChild={(item) => (props) => <a href={item.href} {...props()} />}
/>;
```

### Highlight Text (via `renderItemText` + `Highlight`)

```tsx
import { Highlight } from "@ark-ui/solid";

<Combobox
  items={ITEMS}
  renderItemText={(item, ctx) => <Highlight text={item.label} query={ctx.inputValue} ignoreCase />}
/>;
```

### Dynamic & Creatable (via `collectionRef`)

```tsx
import { Combobox, type ComboboxCollectionApi } from "~/components/ui/combobox";

let api: ComboboxCollectionApi<ItemType> | undefined;

<Combobox
  items={ITEMS}
  allowCustomValue
  collectionRef={(ref) => (api = ref)}
  onInputValueChange={(details) => {
    if (details.reason === "input-change" && details.inputValue.trim()) {
      api?.upsert("[[new]]", { label: details.inputValue, value: "[[new]]" });
    }
  }}
  onValueChange={(details) =>
    api?.update("[[new]]", { label: details.inputValue ?? "", value: details.value[0] ?? "" })
  }
/>;
```

### Async Search (filter off + loading)

```tsx
let api: ComboboxCollectionApi<MovieType> | undefined;

<Combobox
  items={[]}
  itemToString={(m) => m.title}
  itemToValue={(m) => m.id}
  filter={false}
  loading={loading()}
  loadingText={t("common.searching")}
  collectionRef={(ref) => (api = ref)}
  onInputValueChange={(details) => {
    if (details.reason === "input-change") {
      fetchMovies(details.inputValue).then((results) => api?.set(results));
    }
  }}
/>;
```

### Rehydrate

```tsx
let api: ComboboxCollectionApi<ItemType> | undefined;

<Combobox
  items={[]}
  defaultValue={["apple"]}
  rehydrate
  collectionRef={(ref) => (api = ref)}
  onInputValueChange={...}
/>;
// saat data termuat: api?.set(items) → label "Apple" otomatis muncul di input
```

### Custom Object

```tsx
type MovieType = { id: string; title: string; year: number };

<Combobox
  items={MOVIES}
  itemToString={(m) => m.title}
  itemToValue={(m) => m.id}
  isItemDisabled={(m) => m.year < 2000}
  renderItemText={(m) => (
    <span>
      <span class="block font-medium">{m.title}</span>
      <span class="block text-xs text-muted-foreground">{m.year}</span>
    </span>
  )}
/>;
```

### Limit Results

```tsx
<Combobox items={MANY_ITEMS} limit={10} />;
```

### Virtualized

```tsx
<Combobox items={HUGE_ITEMS} virtualized={{ estimateSize: 32, overscan: 10 }} />;
```

> `virtualized` butuh dependency `@tanstack/solid-virtual` (sudah ter-install). Item virtual dirender oleh browser via ResizeObserver; jangan tambahkan `overflow-y-auto` sendiri — scroller sudah di-handle wrapper.

### Override class per part

```tsx
<Combobox items={ITEMS} classes={{ item: "py-2", content: "max-h-80" }} />;
```

---

## Aksesibilitas & Keyboard

Komponen mengikuti [WAI-ARIA Combobox pattern](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/) (input dengan `role="combobox"`, listbox, opsi ter-highlight, dan label WAI-ARIA otomatis dari Ark UI).

| Tombol                  | Perilaku                                               |
| :---------------------- | :----------------------------------------------------- |
| `ArrowDown` / `ArrowUp` | Buka popover / pindah highlight antar item.            |
| `Enter`                 | Pilih item ter-highlight.                              |
| `Escape`                | Tutup popover / hapus teks input.                      |
| `Backspace`             | Hapus teks input (dan nilai terpilih pada `multiple`). |
| `Home` / `End`          | Highlight item pertama / terakhir.                     |
