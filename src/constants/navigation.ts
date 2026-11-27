import type { NavItem } from "@/types";

export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Overview" },
  { href: "/staff", label: "Staff" },
  { href: "/offices", label: "Offices" },
  { href: "/shifts", label: "Shifts" },
  { href: "/shift-assignments", label: "Shift assignments" },
  { href: "/work-durations", label: "Work duration" },
  { href: "/office-assignments", label: "Office assignments" },
];

/** Overview cards — titles/hrefs stay aligned with NAV_ITEMS. */
const OVERVIEW_BLURBS: Record<string, string> = {
  "/staff": "Register, update, and remove team members.",
  "/offices": "Maintain office locations and capacity.",
  "/shifts": "Define shift windows used for assignments.",
  "/shift-assignments": "Assign staff to shifts by day.",
  "/work-durations": "Log hours worked per staff member per day.",
  "/office-assignments": "Map staff to offices with primary placement.",
};

export const OVERVIEW_LINKS = NAV_ITEMS.filter((item) => item.href !== "/").map(
  (item) => ({
    href: item.href,
    title: item.label,
    blurb: OVERVIEW_BLURBS[item.href] ?? "",
  }),
);
