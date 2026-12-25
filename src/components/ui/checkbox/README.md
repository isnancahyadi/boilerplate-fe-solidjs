# Checkbox

Primitif checkbox berbasis **Ark UI** (`@ark-ui/solid/checkbox`) + Tailwind v4. State machine, aksesibilitas WAI-ARIA, dan dukungan state **indeterminate** ditangani otomatis. Ikon indikator menggunakan `lucide-solid` (`CheckIcon` & `MinusIcon`).

- **Sumber**: `src/components/ui/checkbox/index.tsx`
- **Referensi Ark UI**: [`https://ark-ui.com/llms.txt/components/checkbox?framework=solid`](https://ark-ui.com/llms.txt/components/checkbox?framework=solid)

---

## Props Lokal Wrapper

> `label` & `classes` adalah props custom wrapper; props lainnya (passthrough `CheckboxArk.RootBaseProps`) diteruskan langsung ke `Checkbox.Root`.

| Prop              | Tipe                                                                    | Default     | Wajib | Deskripsi                                                                            |
| :---------------- | :---------------------------------------------------------------------- | :---------- | :---- | :----------------------------------------------------------------------------------- |
| `label`           | `string \| JSX.Element \| (state: CheckboxContextState) => JSX.Element` | —           | Tidak | Teks/konten label. Bentuk fungsi menerima state (`Checkbox.Context` Ark) — opsional. |
| `classes`         | `CheckboxClass`                                                         | `{}`        | Tidak | Override class per part: `root`, `control`, `indicator`, `label`.                    |
| `checked`         | `CheckedState` (`true\|false\|"indeterminate"`)                         | `undefined` | Tidak | State checked terkontrol (controlled).                                               |
| `defaultChecked`  | `CheckedState`                                                          | `undefined` | Tidak | State awal uncontrolled.                                                             |
| `onCheckedChange` | `(details: CheckedChangeDetails) => void`                               | `undefined` | Tidak | Callback saat state checked berubah.                                                 |
| `disabled`        | `boolean`                                                               | `undefined` | Tidak | Menonaktifkan checkbox.                                                              |
| `invalid`         | `boolean`                                                               | `undefined` | Tidak | Menandai checkbox invalid (border destructive).                                      |
| `readOnly`        | `boolean`                                                               | `undefined` | Tidak | Checkbox hanya-baca.                                                                 |
| `required`        | `boolean`                                                               | `undefined` | Tidak | Menandai checkbox wajib diisi.                                                       |
| `name`            | `string`                                                                | `undefined` | Tidak | Nama field untuk form submission.                                                    |
| `value`           | `string`                                                                | `"on"`      | Tidak | Nilai yang dikirim saat checked.                                                     |
| `form`            | `string`                                                                | `undefined` | Tidak | Id form yang terkait.                                                                |
| `ids`             | `ElementIds`                                                            | `undefined` | Tidak | Id elemen internal. Berguna untuk komposisi.                                         |

**Data attributes**: `data-state` (`"checked" | "unchecked" | "indeterminate"`), `data-disabled`, `data-invalid`, `data-required`, `data-focus-visible`, `data-hover`, `data-readonly`, `data-active`.

---

## Contoh Penggunaan

```tsx
import { Checkbox } from "~/components/ui/checkbox";

<Checkbox label="Terima syarat & ketentuan" />;
```

### Default checked (uncontrolled)

```tsx
<Checkbox label="Sudah aktif" defaultChecked />;
```

### Controlled

```tsx
import { createSignal } from "solid-js";

const [checked, setChecked] = createSignal(true);

<Checkbox label="Pilih saya" checked={checked()} onCheckedChange={(details) => setChecked(details.checked)} />;
```

### Indeterminate (sebagian terpilih, pola "select all")

```tsx
<Checkbox label="Semua item" checked="indeterminate" />;
```

### Integrasi form

```tsx
<Checkbox label="I agree to the terms" name="terms" value="accepted" />;
```

### Disabled & invalid

```tsx
<Checkbox label="Tidak tersedia" disabled />
<Checkbox label="Wajib dipilih" invalid />
```

### Label dinamis via Context (opsional)

`label` dapat berupa fungsi yang menerima state checkbox (`checked`, `disabled`, `indeterminate`, dll.) — dirender di dalam `Checkbox.Context` Ark:

```tsx
<Checkbox label={(state) => `Disetujui: ${String(state().checked)}`} />;
```

### Override class per part

```tsx
<Checkbox label="Label besar" classes={{ control: "size-5", label: "text-base" }} />;
```

---

## CheckboxGroup

Wrapper group berbasis part `CheckboxArk.Group` dengan pola `items` (seperti `Accordion`). State group (`value`, `defaultValue`, `onValueChange`, `disabled`, `invalid`, `maxSelectedValues`, `name`, `readOnly`) diteruskan langsung ke `Group`, dan `disabled`/`invalid` level group otomatis menurun ke seluruh item.

### Props `CheckboxGroup`

| Prop                | Tipe                                       | Default     | Wajib | Deskripsi                                                                                                                                                |
| :------------------ | :----------------------------------------- | :---------- | :---- | :------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `items`             | `Array<CheckboxGroupItemType>`             | —           | Ya    | Daftar item: `{ value, label, disabled? }`. `label` dapat berupa fungsi state (`(state) => JSX.Element`) — dirender via `Checkbox.Context` item terkait. |
| `classes`           | `CheckboxGroupClass`                       | `{}`        | Tidak | `root` (group) & `item` (`CheckboxClass` per item).                                                                                                      |
| `value`             | `Accessor<Array<string>>`                  | `undefined` | Tidak | Nilai terkontrol (controlled).                                                                                                                           |
| `defaultValue`      | `Accessor<Array<string>> \| Array<string>` | `undefined` | Tidak | Nilai awal uncontrolled.                                                                                                                                 |
| `name`              | `string`                                   | `undefined` | Tidak | Nama field untuk form submission.                                                                                                                        |
| `onValueChange`     | `(value: Array<string>) => void`           | `undefined` | Tidak | Callback saat nilai terpilih berubah.                                                                                                                    |
| `disabled`          | `boolean`                                  | `undefined` | Tidak | Menonaktifkan seluruh group (menurun ke semua item).                                                                                                     |
| `readOnly`          | `boolean`                                  | `undefined` | Tidak | Group hanya-baca.                                                                                                                                        |
| `invalid`           | `boolean`                                  | `undefined` | Tidak | Menandai seluruh group invalid (menurun ke semua item).                                                                                                  |
| `maxSelectedValues` | `number`                                   | `undefined` | Tidak | Batas maksimum nilai yang boleh dipilih.                                                                                                                 |
| `asChild`           | `(props: ParentProps<'div'>) => Element`   | `undefined` | Tidak | Render elemen anak sebagai elemen default, menggabungkan props dan perilaku.                                                                             |

### Contoh group

```tsx
import { CheckboxGroup } from "~/components/ui/checkbox";

<CheckboxGroup
  name="framework"
  defaultValue={["solid"]}
  items={[
    { value: "react", label: "React" },
    { value: "solid", label: "Solid" },
    { value: "vue", label: "Vue", disabled: true },
  ]}
/>;
```

### Group controlled

```tsx
import { createSignal } from "solid-js";

const [value, setValue] = createSignal<Array<string>>(["solid"]);

<CheckboxGroup
  name="framework"
  value={value()}
  onValueChange={setValue}
  items={[...]}
/>;
```

### Item dengan label dinamis via Context

Setiap item adalah `Checkbox` utuh, jadi `label`-nya bisa menerima state item terkait:

```tsx
<CheckboxGroup
  name="framework"
  items={[
    { value: "react", label: "React" },
    { value: "solid", label: (state) => `Solid: ${String(state().checked)}` },
  ]}
/>;
```

### Group dengan limit & invalid

```tsx
<CheckboxGroup name="tags" maxSelectedValues={2} items={[...]} />
<CheckboxGroup name="tags" invalid items={[...]} />
```

---

## Aksesibilitas & Keyboard

Komponen mengikuti [WAI-ARIA Checkbox pattern](https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/). Root dirender sebagai elemen `<label>` sehingga seluruh area (control + label) dapat diklik, dan hidden input membawa `aria-labelledby` labelnya.

| Tombol  | Perilaku               |
| :------ | :--------------------- |
| `Space` | Toggle state checkbox. |
