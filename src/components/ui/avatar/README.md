# Avatar

Primitif avatar berbasis **Ark UI** (`@ark-ui/solid/avatar`) + Tailwind v4 + CVA-style class map. Menampilkan gambar profil bulat dengan fallback otomatis (mis. inisial nama) saat gambar tidak tersedia atau gagal dimuat. Status loading gambar ditangani otomatis oleh state machine Ark UI.

- **Sumber**: `src/components/ui/avatar/index.tsx`
- **Referensi Ark UI**: [`https://ark-ui.com/llms.txt/components/avatar?framework=solid`](https://ark-ui.com/llms.txt/components/avatar?framework=solid)

---

## Props Lokal Wrapper

| Prop       | Tipe                    | Default     | Deskripsi                                                            |
| :--------- | :---------------------- | :---------- | :------------------------------------------------------------------- |
| `src`      | `string`                | `undefined` | URL sumber gambar avatar.                                            |
| `alt`      | `string`                | `"avatar"`  | Teks alternatif gambar (di-set default oleh wrapper).                |
| `fallback` | `string \| JSX.Element` | `undefined` | Konten fallback (mis. inisial nama) saat gambar kosong/gagal dimuat. |
| `classes`  | `AvatarClass`           | `{}`        | Override class per part: `root`, `fallback`, `image`.                |

> **Default perilaku**: ukuran root `size-12` (3rem), latar `bg-surface-tertiary`, teks fallback otomatis `uppercase`. Teks fallback yang berupa `string` dirender apa adanya — tulis inisial (mis. `"AR"`) agar sesuai gaya kapital.

---

## Props Ark UI Root (diteruskan ke `Avatar.Root`)

Semua props di bawah ini adalah bagian dari `AvatarArk.RootBaseProps` dan diteruskan langsung ke `Avatar.Root` (dikutip dari dokumentasi Ark UI):

| Prop             | Tipe                                     | Default     | Deskripsi                                                                    |
| :--------------- | :--------------------------------------- | :---------- | :--------------------------------------------------------------------------- |
| `asChild`        | `(props: ParentProps<'div'>) => Element` | `undefined` | Render elemen anak sebagai elemen default, menggabungkan props dan perilaku. |
| `ids`            | `ElementIds`                             | `undefined` | Id elemen dalam avatar. Berguna untuk komposisi.                             |
| `onStatusChange` | `(details: StatusChangeDetails) => void` | `undefined` | Callback saat status loading gambar berubah (`loading`, `loaded`, `error`).  |

**Data attributes**: `data-scope="avatar"`, `data-part` (`root` / `image` / `fallback`), `data-state` pada `image` (`"visible" | "hidden"`) dan `fallback` (`"hidden" | "visible"`).

---

## Contoh Penggunaan

```tsx
import { Avatar } from "~/components/ui/avatar";

<Avatar src="https://i.pravatar.cc/300?u=a" alt="Foto profil" />;
```

### Fallback inisial saja (tanpa gambar)

```tsx
<Avatar fallback="AR" />;
```

### Fallback + gambar (fallback tampil otomatis saat gambar gagal)

```tsx
<Avatar src="https://i.pravatar.cc/300?u=a" fallback="AR" onStatusChange={(details) => console.log(details.status)} />;
```

### Ukuran kecil + override class per part

```tsx
<Avatar fallback="AR" classes={{ root: "size-8 text-xs", fallback: "text-xs" }} />;
```

---

## Aksesibilitas

Avatar bersifat non-interaktif (tidak memiliki pola interaksi keyboard). Elemen `Avatar.Image` menerima atribut `alt` untuk screen reader; saat gambar gagal dimuat, konten `Avatar.Fallback` (mis. inisial) yang terbaca. Gunakan `alt` yang deskriptif, atau kosongkan (`alt=""`) bila avatar hanya dekoratif dan nama user sudah tersedia di sekitarnya.
