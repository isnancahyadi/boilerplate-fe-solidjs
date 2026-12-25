import { type PropDoc, p } from "~/features/ui-docs/components/shared/PropsSection";

export const ACCORDION_PROPS: Array<PropDoc> = [
  p("items", "Array<AccordionItemType>", "—", true, "uiDocs.props.accordion.items"),
  p("classes", "AccordionClass", "{}", false, "uiDocs.props.accordion.classes"),
  p("collapsible", "boolean", "false", false, "uiDocs.props.accordion.collapsible"),
  p("defaultValue", "Array<string>", "undefined", false, "uiDocs.props.accordion.defaultValue"),
  p("disabled", "boolean", "undefined", false, "uiDocs.props.accordion.disabled"),
  p("ids", "ElementIds", "undefined", false, "uiDocs.props.accordion.ids"),
  p("lazyMount", "boolean", "false", false, "uiDocs.props.accordion.lazyMount"),
  p("multiple", "boolean", "false", false, "uiDocs.props.accordion.multiple"),
  p(
    "onFocusChange",
    "(details: FocusChangeDetails) => void",
    "undefined",
    false,
    "uiDocs.props.accordion.onFocusChange",
  ),
  p(
    "onValueChange",
    "(details: ValueChangeDetails) => void",
    "undefined",
    false,
    "uiDocs.props.accordion.onValueChange",
  ),
  p("orientation", "'horizontal' | 'vertical'", "'vertical'", false, "uiDocs.props.accordion.orientation"),
  p("unmountOnExit", "boolean", "false", false, "uiDocs.props.accordion.unmountOnExit"),
  p("value", "Array<string>", "undefined", false, "uiDocs.props.accordion.value"),
  p("asChild", "(props: ParentProps<'div'>) => Element", "undefined", false, "uiDocs.props.accordion.asChild"),
];
