import { type PropDoc, p } from "~/features/ui-docs/components/shared/PropsSection";

export const AVATAR_PROPS: Array<PropDoc> = [
  p("src", "string", "undefined", false, "uiDocs.props.avatar.src"),
  p("alt", "string", '"avatar"', false, "uiDocs.props.avatar.alt"),
  p("fallback", "string | JSX.Element", "undefined", false, "uiDocs.props.avatar.fallback"),
  p("classes", "AvatarClass", "{}", false, "uiDocs.props.avatar.classes"),
  p("asChild", "(props: ParentProps<'div'>) => Element", "undefined", false, "uiDocs.props.avatar.asChild"),
  p("ids", "ElementIds", "undefined", false, "uiDocs.props.avatar.ids"),
  p(
    "onStatusChange",
    "(details: StatusChangeDetails) => void",
    "undefined",
    false,
    "uiDocs.props.avatar.onStatusChange",
  ),
];
