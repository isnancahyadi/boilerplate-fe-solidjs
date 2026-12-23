import {
  Combobox as ComboboxArk,
  type ComboboxInputValueChangeDetails,
  useComboboxContext,
  useListCollection,
} from "@ark-ui/solid/combobox";
import { useFilter } from "@ark-ui/solid/locale";
import { createVirtualizer } from "@tanstack/solid-virtual";
import CheckIcon from "lucide-solid/icons/check";
import ChevronsUpDownIcon from "lucide-solid/icons/chevrons-up-down";
import LoaderCircleIcon from "lucide-solid/icons/loader-circle";
import XIcon from "lucide-solid/icons/x";
import { type ComponentProps, createRenderEffect, For, type JSX, onMount, Show, splitProps } from "solid-js";
import { Portal } from "solid-js/web";

import { cn } from "~/lib/utils";

type ComboboxClass = {
  root?: string;
  label?: string;
  control?: string;
  input?: string;
  trigger?: string;
  clearTrigger?: string;
  content?: string;
  itemGroup?: string;
  itemGroupLabel?: string;
  item?: string;
  itemText?: string;
  itemIndicator?: string;
  status?: string;
  empty?: string;
};

export type ComboboxItemType = {
  label: string;
  value: string;
  disabled?: boolean;
};

export type ComboboxCollectionApi<T> = ReturnType<typeof useListCollection<T>>;

export const ComboboxContextSlot = ComboboxArk.Context;

type ComboboxItemAsChild<T> = (item: T) => NonNullable<ComponentProps<typeof ComboboxArk.Item>["asChild"]>;

export type ComboboxProps<T = ComboboxItemType> = Omit<ComboboxArk.RootBaseProps<T>, "class" | "collection"> & {
  items: Array<T>;
  itemToString?: (item: T) => string;
  itemToValue?: (item: T) => string;
  isItemDisabled?: (item: T) => boolean;
  filter?: ((itemText: string, filterText: string, item: T) => boolean) | false;
  limit?: number;
  groupBy?: (item: T, index: number) => string;
  renderItemText?: (item: T, ctx: { inputValue: string }) => JSX.Element;
  itemAsChild?: ComboboxItemAsChild<T>;
  collectionRef?: (api: ComboboxCollectionApi<T>) => void;
  rehydrate?: boolean;
  virtualized?: { estimateSize?: number; overscan?: number };
  label?: string | JSX.Element;
  placeholder?: string;
  emptyText?: string | JSX.Element;
  loadingText?: string | JSX.Element;
  children?: JSX.Element;
  classes?: ComboboxClass;
};

export function Combobox<T = ComboboxItemType>(rawProps: ComboboxProps<T>) {
  const props = rawProps as ComboboxProps<T>;
  const [local, others] = splitProps(props, [
    "items",
    "label",
    "placeholder",
    "emptyText",
    "loadingText",
    "loading",
    "classes",
    "onInputValueChange",
    "filter",
    "limit",
    "groupBy",
    "itemToString",
    "itemToValue",
    "isItemDisabled",
    "renderItemText",
    "itemAsChild",
    "collectionRef",
    "rehydrate",
    "virtualized",
    "scrollToIndexFn",
    "children",
  ]);

  const filterFn = useFilter({ sensitivity: "base" })();
  const collectionApi = useListCollection({
    get initialItems() {
      return local.items;
    },
    get filter() {
      return local.filter === false ? undefined : (local.filter ?? filterFn.contains);
    },
    get limit() {
      return local.limit;
    },
    get groupBy() {
      return local.groupBy;
    },
    get itemToString() {
      return local.itemToString;
    },
    get itemToValue() {
      return local.itemToValue;
    },
    get isItemDisabled() {
      return local.isItemDisabled;
    },
  });
  const { collection, filter } = collectionApi;

  onMount(() => local.collectionRef?.(collectionApi));

  const handleInputChange = (details: ComboboxInputValueChangeDetails) => {
    if (local.filter !== false) filter(details.inputValue);
    local.onInputValueChange?.(details);
  };

  let scrollerRef: HTMLDivElement | undefined;
  const virtualizer = createVirtualizer({
    get count() {
      return collection().size;
    },
    getScrollElement: () => scrollerRef ?? null,
    estimateSize: () => local.virtualized?.estimateSize ?? 32,
    overscan: local.virtualized?.overscan ?? 10,
  });

  return (
    <ComboboxArk.Root
      {...others}
      class={cn("flex w-full flex-col gap-1.5", local.classes?.root)}
      collection={collection()}
      scrollToIndexFn={
        local.virtualized
          ? (details: { index: number }) =>
              virtualizer.scrollToIndex(details.index, { align: "center", behavior: "auto" })
          : local.scrollToIndexFn
      }
      onInputValueChange={handleInputChange}
    >
      <Show when={local.rehydrate}>
        <ComboboxRehydrate />
      </Show>
      {local.children}
      <Show when={local.label}>
        <ComboboxArk.Label
          class={cn("text-sm font-medium leading-5 text-foreground select-none", local.classes?.label)}
        >
          {local.label}
        </ComboboxArk.Label>
      </Show>
      <ComboboxArk.Control class={cn("relative", local.classes?.control)}>
        <ComboboxArk.Input
          placeholder={local.placeholder}
          class={cn(
            "box-border h-10 w-full min-w-0 rounded-md border border-input bg-transparent",
            "pl-3 pr-16 text-sm leading-5 text-foreground outline-none",
            "transition-[border-color,box-shadow] duration-150",
            "placeholder:text-muted-foreground",
            "focus:border-primary focus:ring-1 focus:ring-primary",
            "data-disabled:opacity-50 data-disabled:grayscale",
            "data-invalid:border-destructive data-invalid:focus:border-destructive data-invalid:focus:ring-destructive",
            local.classes?.input,
          )}
        />
        <div class="pointer-events-none absolute inset-e-2 top-1/2 flex -translate-y-1/2 items-center gap-0.5">
          <ComboboxArk.ClearTrigger
            class={cn(
              "pointer-events-auto flex items-center justify-center border-0 bg-transparent",
              "text-muted-foreground hover:text-foreground",
              "[&_svg]:size-4",
              local.classes?.clearTrigger,
            )}
          >
            <XIcon />
          </ComboboxArk.ClearTrigger>
          <ComboboxArk.Trigger
            class={cn(
              "pointer-events-auto flex items-center justify-center border-0 bg-transparent",
              "text-muted-foreground hover:text-foreground",
              "[&_svg]:size-4",
              local.classes?.trigger,
            )}
          >
            <ChevronsUpDownIcon />
          </ComboboxArk.Trigger>
        </div>
      </ComboboxArk.Control>
      <Portal>
        <ComboboxArk.Positioner>
          <ComboboxArk.Content
            class={cn(
              "z-50 flex flex-col gap-1 rounded-md border border-input",
              "bg-surface-elevated p-1 shadow-md outline-none",
              "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
              "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
              // virtualized: scroller internal yang handle overflow; normal: overflow di Content
              local.virtualized
                ? "overflow-hidden"
                : "max-h-[min(var(--available-height,300px),300px)] overflow-y-auto overscroll-contain scroll-py-1",
              local.classes?.content,
            )}
          >
            <Show when={local.loading}>
              <div
                data-part="status"
                class={cn("flex items-center gap-2 p-2 text-sm text-muted-foreground", local.classes?.status)}
              >
                <LoaderCircleIcon class="size-4 animate-spin" />
                <Show when={local.loadingText}>
                  <span>{local.loadingText}</span>
                </Show>
              </div>
            </Show>
            <Show
              when={local.virtualized}
              fallback={
                <>
                  <ComboboxArk.Empty
                    class={cn("flex items-center gap-2 p-2 text-sm text-muted-foreground", local.classes?.empty)}
                  >
                    {local.emptyText}
                  </ComboboxArk.Empty>
                  <Show
                    when={local.groupBy}
                    fallback={
                      <For each={collection().items}>{(item) => <ComboboxItemRow item={item} local={local} />}</For>
                    }
                  >
                    <For each={collection().group()}>
                      {([groupLabel, groupItems]) => (
                        <ComboboxArk.ItemGroup class={cn("flex flex-col", local.classes?.itemGroup)}>
                          <ComboboxArk.ItemGroupLabel
                            class={cn(
                              "py-1.5 px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wide",
                              local.classes?.itemGroupLabel,
                            )}
                          >
                            {groupLabel}
                          </ComboboxArk.ItemGroupLabel>
                          <For each={groupItems}>{(item) => <ComboboxItemRow item={item} local={local} />}</For>
                        </ComboboxArk.ItemGroup>
                      )}
                    </For>
                  </Show>
                </>
              }
            >
              <div
                ref={scrollerRef}
                class="box-border max-h-[min(var(--available-height,300px),300px)] overflow-auto overscroll-contain scroll-py-1 scrollbar-thin"
              >
                <div
                  style={{
                    height: `${virtualizer.getTotalSize()}px`,
                    width: "100%",
                    position: "relative",
                  }}
                >
                  <For each={virtualizer.getVirtualItems()}>
                    {(virtualItem) => {
                      const item = collection().items[virtualItem.index];
                      return (
                        <ComboboxItemRow
                          item={item as T}
                          local={local}
                          style={{
                            position: "absolute",
                            top: 0,
                            left: 0,
                            width: "100%",
                            height: `${virtualItem.size}px`,
                            transform: `translateY(${virtualItem.start}px)`,
                          }}
                          aria-setsize={collection().size}
                          aria-posinset={virtualItem.index + 1}
                        />
                      );
                    }}
                  </For>
                </div>
              </div>
            </Show>
          </ComboboxArk.Content>
        </ComboboxArk.Positioner>
      </Portal>
    </ComboboxArk.Root>
  );
}

function ComboboxRehydrate() {
  const context = useComboboxContext();
  let hydrated = false;
  createRenderEffect(() => {
    if (context().value.length && context().collection.size && !hydrated) {
      context().syncSelectedItems();
      hydrated = true;
    }
  });
  return null;
}

type ComboboxItemLocal<T> = Pick<ComboboxProps<T>, "classes" | "renderItemText" | "itemAsChild">;

function ComboboxItemRow<T>(rowProps: {
  item: T;
  local: ComboboxItemLocal<T>;
  style?: JSX.CSSProperties;
  "aria-setsize"?: number;
  "aria-posinset"?: number;
}) {
  const context = useComboboxContext();
  return (
    <ComboboxArk.Item
      item={rowProps.item}
      asChild={rowProps.local.itemAsChild?.(rowProps.item)}
      class={cn(
        "flex items-center justify-between gap-2 rounded-sm p-2 text-sm leading-5 text-foreground",
        "select-none outline-none",
        "data-highlighted:bg-surface-secondary",
        "data-[state=checked]:text-primary",
        "data-disabled:text-muted-foreground data-disabled:opacity-50",
        rowProps.local.classes?.item,
      )}
      style={rowProps.style}
      aria-setsize={rowProps["aria-setsize"]}
      aria-posinset={rowProps["aria-posinset"]}
    >
      <ComboboxArk.ItemText class={cn("flex-1 truncate", rowProps.local.classes?.itemText)}>
        <Show when={rowProps.local.renderItemText} fallback={context().collection.stringifyItem(rowProps.item)}>
          {rowProps.local.renderItemText?.(rowProps.item, {
            inputValue: context().inputValue,
          })}
        </Show>
      </ComboboxArk.ItemText>
      <ComboboxArk.ItemIndicator
        class={cn(
          "flex shrink-0 items-center justify-center text-primary [&_svg]:size-4",
          rowProps.local.classes?.itemIndicator,
        )}
      >
        <CheckIcon />
      </ComboboxArk.ItemIndicator>
    </ComboboxArk.Item>
  );
}
