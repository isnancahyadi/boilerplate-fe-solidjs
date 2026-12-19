import { Accordion as AccordionArk, useAccordionItemContext } from "@ark-ui/solid/accordion";
import ChevronDownIcon from "lucide-solid/icons/chevron-down";
import { Index, type JSX, mergeProps, splitProps } from "solid-js";

import { cn } from "~/lib/utils";

interface AccordionClass {
  root?: string;
  item?: string;
  trigger?: string;
  indicator?: string;
  content?: string;
  body?: string;
}

export interface AccordionItemType {
  value: string;
  title: string | JSX.Element;
  content: string | JSX.Element | ((itemState: AccordionItemState) => JSX.Element);
  disabled?: boolean;
}

export type AccordionItemState = ReturnType<typeof useAccordionItemContext>;

export interface AccordionProps extends Omit<AccordionArk.RootBaseProps, "class"> {
  items: Array<AccordionItemType>;
  classes?: AccordionClass;
}

export function Accordion(rawProps: AccordionProps) {
  const props = mergeProps({ lazyMount: true, multiple: true }, rawProps);
  const [local, others] = splitProps(props, ["items", "classes"]);

  return (
    <AccordionArk.Root
      {...others}
      class={cn("flex flex-col text-foreground", "data-[orientation=horizontal]:flex-row", local.classes?.root)}
    >
      <Index each={local.items}>
        {(item) => (
          <AccordionArk.Item
            value={item().value}
            class={cn(
              "border-b border-border",
              "data-[orientation=horizontal]:flex data-[orientation=horizontal]:border-e data-[orientation=vertical]:block",
              "[overflow-anchor:none]",
              local.classes?.item,
            )}
            disabled={item().disabled}
          >
            <AccordionArk.ItemTrigger
              class={cn(
                "flex items-center justify-between gap-3 px-2 text-base font-semibold leading-normal text-start",
                "data-disabled:grayscale data-disabled:opacity-50",
                "data-[orientation=vertical]:w-full data-[orientation=vertical]:min-h-10",
                "data-[orientation=horizontal]:h-full data-[orientation=horizontal]:min-w-10 data-[orientation=horizontal]:[writing-mode:sideways-lr]",
                local.classes?.trigger,
              )}
            >
              {item().title}
              <AccordionArk.ItemIndicator
                class={cn(
                  "inline-flex origin-center items-center justify-center transition-transform duration-200",
                  "data-[state=open]:rotate-180",
                  "[&_svg]:size-[1.2em]",
                  local.classes?.indicator,
                )}
              >
                <ChevronDownIcon />
              </AccordionArk.ItemIndicator>
            </AccordionArk.ItemTrigger>
            <AccordionArk.ItemContent
              class={cn(
                "overflow-hidden rounded-lg",
                "data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
                "data-[orientation=horizontal]:*:whitespace-nowrap data-[orientation=horizontal]:data-[state=open]:animate-accordion-width-down data-[orientation=horizontal]:data-[state=closed]:animate-accordion-width-up data-[orientation=horizontal]:will-change-[width]",
                local.classes?.content,
              )}
            >
              <div class={cn("px-2 pb-2.5 leading-normal", local.classes?.body)}>
                <AccordionItemBody content={item().content} />
              </div>
            </AccordionArk.ItemContent>
          </AccordionArk.Item>
        )}
      </Index>
    </AccordionArk.Root>
  );
}

function AccordionItemBody(props: { content: AccordionItemType["content"] }) {
  const itemState = useAccordionItemContext();
  return typeof props.content === "function" ? props.content(itemState) : props.content;
}
