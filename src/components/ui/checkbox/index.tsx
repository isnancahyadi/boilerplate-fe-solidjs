import { Checkbox as CheckboxArk, useCheckboxContext } from "@ark-ui/solid/checkbox";
import CheckIcon from "lucide-solid/icons/check";
import MinusIcon from "lucide-solid/icons/minus";
import { Index, type JSX, splitProps } from "solid-js";

import { cn } from "~/lib/utils";

type CheckboxClass = {
  root?: string;
  control?: string;
  indicator?: string;
  label?: string;
};

export type CheckboxGroupItemType = {
  value: string;
  label: string | JSX.Element | ((state: CheckboxContextState) => JSX.Element);
  disabled?: boolean;
};

export type CheckboxGroupClass = {
  root?: string;
  item?: CheckboxClass;
};

export type CheckboxContextState = ReturnType<typeof useCheckboxContext>;

export type CheckboxProps = Omit<CheckboxArk.RootBaseProps, "class" | "children"> & {
  label?: string | JSX.Element | ((state: CheckboxContextState) => JSX.Element);
  classes?: CheckboxClass;
};

export function Checkbox(rawProps: CheckboxProps) {
  const [local, others] = splitProps(rawProps, ["label", "classes"]);

  return (
    <CheckboxArk.Root
      {...others}
      class={cn(
        "relative inline-flex items-center gap-2 align-top text-foreground",
        "data-disabled:grayscale data-disabled:opacity-50",
        local.classes?.root,
      )}
    >
      <CheckboxArk.Control
        class={cn(
          "inline-flex size-5 shrink-0 items-center justify-center rounded-sm border border-input bg-transparent text-primary-foreground",
          "data-[state=checked]:border-primary data-[state=checked]:bg-primary",
          "data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary",
          "data-focus-visible:outline-2 data-focus-visible:outline-offset-2 data-focus-visible:outline-primary",
          "data-invalid:border-destructive",
          "data-invalid:data-focus-visible:border-destructive data-invalid:data-focus-visible:ring-1 data-invalid:data-focus-visible:ring-destructive",
          "[&_svg]:size-3.5",
          local.classes?.control,
        )}
      >
        <CheckboxArk.Indicator class={cn("flex items-center justify-center", local.classes?.indicator)}>
          <CheckIcon />
        </CheckboxArk.Indicator>
        <CheckboxArk.Indicator indeterminate class={cn("flex items-center justify-center", local.classes?.indicator)}>
          <MinusIcon />
        </CheckboxArk.Indicator>
      </CheckboxArk.Control>
      <CheckboxArk.Label class={cn("select-none text-base leading-4 text-foreground", local.classes?.label)}>
        <CheckboxLabelContent label={local.label} />
      </CheckboxArk.Label>
      <CheckboxArk.HiddenInput />
    </CheckboxArk.Root>
  );
}

export type CheckboxGroupProps = Omit<CheckboxArk.GroupBaseProps, "class" | "children"> & {
  items: Array<CheckboxGroupItemType>;
  classes?: CheckboxGroupClass;
};

export function CheckboxGroup(rawProps: CheckboxGroupProps) {
  const [local, others] = splitProps(rawProps, ["items", "classes"]);

  return (
    <CheckboxArk.Group {...others} class={cn("flex flex-col gap-2", local.classes?.root)}>
      <Index each={local.items}>
        {(item) => (
          <Checkbox
            value={item().value}
            disabled={item().disabled}
            label={item().label}
            classes={local.classes?.item}
          />
        )}
      </Index>
    </CheckboxArk.Group>
  );
}

function CheckboxLabelContent(props: { label: CheckboxProps["label"] }) {
  return typeof props.label === "function" ? <CheckboxLabelContext label={props.label} /> : props.label;
}

function CheckboxLabelContext(props: { label: (state: CheckboxContextState) => JSX.Element }) {
  const state = useCheckboxContext();
  return props.label(state);
}
