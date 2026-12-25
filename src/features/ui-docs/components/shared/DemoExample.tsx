import type { JSX } from "solid-js";

interface DemoExampleProps {
  title: string;
  code: string;
  codeLabel: string;
  children: JSX.Element;
}

export function DemoExample(props: DemoExampleProps) {
  return (
    <article class="grid gap-4 border-t border-border py-7">
      <div class="min-w-0">
        <h3 class="text-base font-semibold text-foreground">{props.title}</h3>
        <div class="mt-3 overflow-x-auto rounded-lg border border-border bg-surface-primary p-4 md:p-6">
          {props.children}
        </div>
      </div>
      <details class="min-w-0 border-t border-border pt-3">
        <summary class="cursor-pointer rounded-sm text-sm font-medium text-foreground outline-none hover:text-primary focus-visible:ring-2 focus-visible:ring-ring">
          {props.codeLabel}
        </summary>
        <pre class="mt-3 overflow-x-auto rounded-lg bg-muted p-4 text-xs leading-relaxed text-foreground">
          <code>{props.code}</code>
        </pre>
      </details>
    </article>
  );
}
