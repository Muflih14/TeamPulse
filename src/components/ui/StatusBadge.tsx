import { formatStatus } from "@/utils/format";

/* Local visual map — only StatusBadge needs these tones. */
const tones: Record<string, string> = {
  active: "bg-emerald-50 text-emerald-800",
  inactive: "bg-slate-100 text-slate-700",
  on_leave: "bg-amber-50 text-amber-800",
};

export function StatusBadge({ status }: { status: string }) {
  const tone = tones[status] ?? "bg-slate-100 text-slate-700";
  return (
    <span
      className={`caption inline-flex rounded-md px-2 py-0.5 font-medium capitalize ${tone}`}
    >
      {formatStatus(status)}
    </span>
  );
}
