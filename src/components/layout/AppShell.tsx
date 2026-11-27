import { Suspense, type ReactNode } from "react";
import { SidebarNav } from "@/components/layout/SidebarNav";

function NavFallback() {
  return (
    <div className="space-y-2 px-3 pb-4">
      {Array.from({ length: 7 }).map((_, index) => (
        <div key={index} className="h-9 animate-pulse rounded-md bg-white/10" />
      ))}
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[240px_1fr]">
      <aside className="border-b border-line bg-sidebar lg:border-b-0 lg:border-r">
        <div className="px-5 py-6">
          <p className="brand">StaffDesk</p>
          <p className="brand-sub mt-1">Operations dashboard</p>
        </div>
        <Suspense fallback={<NavFallback />}>
          <SidebarNav />
        </Suspense>
      </aside>
      <main className="bg-canvas px-4 py-6 sm:px-8 sm:py-8">
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>
    </div>
  );
}
