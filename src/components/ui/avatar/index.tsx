import { Avatar as AvatarArk } from "@ark-ui/solid/avatar";
import { type JSX, mergeProps, Show, splitProps } from "solid-js";

import { cn } from "~/lib/utils";

type AvatarClass = {
  root?: string;
  fallback?: string;
  image?: string;
};

export type AvatarProps = Omit<AvatarArk.RootBaseProps, "class"> & {
  src?: string;
  alt?: string;
  fallback?: string | JSX.Element;
  classes?: AvatarClass;
};

export function Avatar(rawProps: AvatarProps) {
  const props = mergeProps({ alt: "avatar" }, rawProps);
  const [local, others] = splitProps(props, ["src", "alt", "fallback", "classes"]);

  return (
    <AvatarArk.Root
      {...others}
      class={cn(
        "relative inline-flex shrink-0 select-none items-center justify-center rounded-full align-top bg-surface-tertiary font-medium text-base text-foreground size-12",
        local.classes?.root,
      )}
    >
      <Show when={local.fallback}>
        <AvatarArk.Fallback class={cn("rounded-[inherit] font-medium uppercase leading-none", local.classes?.fallback)}>
          {local.fallback}
        </AvatarArk.Fallback>
      </Show>
      <AvatarArk.Image
        src={local.src}
        alt={local.alt}
        class={cn("h-full w-full rounded-[inherit] object-cover", local.classes?.image)}
      />
    </AvatarArk.Root>
  );
}
