/**
 * Semantic typography class names — keep in sync with `styles/_typography.scss`.
 * Prefer these over ad-hoc Tailwind font/size stacks for consistent type.
 *
 * @example
 * <h1 className={type.titleLarge}>Staff</h1>
 * <p className={cn(type.bodyMuted, "mt-2")}>Helper copy</p>
 */
export const type = {
  label: "label",
  labelMuted: "label-muted",
  fieldLabel: "field-label",
  titleLarge: "title-large",
  title: "title",
  titleSm: "title-sm",
  subtitle: "subtitle",
  body: "body",
  bodySm: "body-sm",
  bodyMuted: "body-muted",
  caption: "caption",
  brand: "brand",
  brandSub: "brand-sub",
} as const;

export type TypographyClass = (typeof type)[keyof typeof type];
