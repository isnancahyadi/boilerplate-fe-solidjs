import { type PropDoc, p } from "~/features/ui-docs/components/shared/PropsSection";

export const CHECKBOX_PROPS: Array<PropDoc> = [
  p(
    "label",
    "string | JSX.Element | (state: CheckboxContextState) => JSX.Element",
    "—",
    false,
    "uiDocs.props.checkbox.label",
  ),
  p("classes", "CheckboxClass", "{}", false, "uiDocs.props.checkbox.classes"),
  p("checked", 'CheckedState (`true|false|"indeterminate"`)', "undefined", false, "uiDocs.props.checkbox.checked"),
  p("defaultChecked", "CheckedState", "undefined", false, "uiDocs.props.checkbox.defaultChecked"),
  p(
    "onCheckedChange",
    "(details: CheckedChangeDetails) => void",
    "undefined",
    false,
    "uiDocs.props.checkbox.onCheckedChange",
  ),
  p("disabled", "boolean", "undefined", false, "uiDocs.props.checkbox.disabled"),
  p("invalid", "boolean", "undefined", false, "uiDocs.props.checkbox.invalid"),
  p("readOnly", "boolean", "undefined", false, "uiDocs.props.checkbox.readOnly"),
  p("required", "boolean", "undefined", false, "uiDocs.props.checkbox.required"),
  p("name", "string", "undefined", false, "uiDocs.props.checkbox.name"),
  p("value", "string", '"on"', false, "uiDocs.props.checkbox.value"),
  p("form", "string", "undefined", false, "uiDocs.props.checkbox.form"),
  p("ids", "ElementIds", "undefined", false, "uiDocs.props.checkbox.ids"),
];

export const CHECKBOX_GROUP_PROPS: Array<PropDoc> = [
  p("items", "Array<CheckboxGroupItemType>", "—", true, "uiDocs.props.checkboxGroup.items"),
  p("classes", "CheckboxGroupClass", "{}", false, "uiDocs.props.checkboxGroup.classes"),
  p("value", "Accessor<Array<string>>", "undefined", false, "uiDocs.props.checkboxGroup.value"),
  p(
    "defaultValue",
    "Accessor<Array<string>> | Array<string>",
    "undefined",
    false,
    "uiDocs.props.checkboxGroup.defaultValue",
  ),
  p("name", "string", "undefined", false, "uiDocs.props.checkboxGroup.name"),
  p("onValueChange", "(value: Array<string>) => void", "undefined", false, "uiDocs.props.checkboxGroup.onValueChange"),
  p("disabled", "boolean", "undefined", false, "uiDocs.props.checkboxGroup.disabled"),
  p("readOnly", "boolean", "undefined", false, "uiDocs.props.checkboxGroup.readOnly"),
  p("invalid", "boolean", "undefined", false, "uiDocs.props.checkboxGroup.invalid"),
  p("maxSelectedValues", "number", "undefined", false, "uiDocs.props.checkboxGroup.maxSelectedValues"),
  p("asChild", "(props: ParentProps<'div'>) => Element", "undefined", false, "uiDocs.props.checkboxGroup.asChild"),
];
