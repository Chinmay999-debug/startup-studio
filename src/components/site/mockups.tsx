import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function BrowserFrame({
  url = "startupsetup.in",
  children,
  className,
  dark = false,
}: {
  url?: string;
  children: ReactNode;
  className?: string;
  dark?: boolean;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border shadow-float",
        dark ? "border-white/10 bg-ink" : "border-border bg-background",
        className,
      )}
    >
      <div
        className={cn(
          "flex items-center gap-3 border-b px-4 py-3",
          dark ? "border-white/10 bg-white/[0.03]" : "border-border bg-surface",
        )}
      >
        <div className="flex shrink-0 gap-1.5">
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
        </div>
        <div
          className={cn(
            "mx-auto w-full max-w-[280px] truncate rounded-md px-3 py-1 text-center font-mono text-[10px]",
            dark ? "bg-white/[0.06] text-white/50" : "bg-background text-muted-foreground",
          )}
        >
          {url}
        </div>
        <div className="w-8 shrink-0" />
      </div>
      <div className={cn(dark ? "bg-ink" : "bg-background")}>{children}</div>
    </div>
  );
}

/* ---------- Healvo: clinic practice management dashboard ---------- */

export function ClinicDashboardMock() {
  const rows = [
    ["09:00", "R. Mehta", "Root canal", "In chair"],
    ["09:40", "A. Kulkarni", "Scaling", "Waiting"],
    ["10:15", "S. Nair", "Implant review", "Confirmed"],
    ["11:00", "D. Shah", "Braces adjust", "Confirmed"],
  ];
  return (
    <div className="grid grid-cols-[auto_1fr] text-foreground">
      <aside className="hidden w-44 flex-col gap-1 border-r border-border bg-surface p-4 sm:flex">
        <div className="mb-4 flex items-center gap-2">
          <span className="size-5 rounded-md bg-gradient-brand" />
          <span className="text-xs font-semibold tracking-tight">Healvo</span>
        </div>
        {["Today", "Patients", "Treatments", "Billing", "Recalls", "Reports"].map((i, n) => (
          <div
            key={i}
            className={cn(
              "rounded-md px-2.5 py-1.5 text-[11px]",
              n === 0 ? "bg-background font-medium shadow-soft" : "text-muted-foreground",
            )}
          >
            {i}
          </div>
        ))}
      </aside>
      <div className="min-w-0 p-4 sm:p-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="text-[11px] text-muted-foreground">Friday, 12 June</div>
            <div className="text-base font-semibold tracking-tight sm:text-lg">Today's chair</div>
          </div>
          <div className="hidden gap-2 sm:flex">
            {["Appointments 18", "Revenue ₹64,200", "No-shows 1"].map((s) => (
              <div
                key={s}
                className="rounded-lg border border-border bg-surface px-2.5 py-1.5 text-[10px] text-muted-foreground"
              >
                {s}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-[1.6fr_1fr]">
          <div className="rounded-xl border border-border">
            {rows.map(([t, name, proc, status], i) => (
              <div
                key={name}
                className={cn(
                  "grid grid-cols-[46px_1fr_auto] items-center gap-3 px-3 py-2.5 text-[11px]",
                  i !== rows.length - 1 && "border-b border-border",
                )}
              >
                <span className="font-mono text-[10px] text-muted-foreground">{t}</span>
                <span className="min-w-0">
                  <span className="block truncate font-medium">{name}</span>
                  <span className="block truncate text-[10px] text-muted-foreground">{proc}</span>
                </span>
                <span
                  className={cn(
                    "shrink-0 rounded-full px-2 py-0.5 text-[9px] font-medium",
                    status === "In chair"
                      ? "bg-teal/15 text-teal"
                      : status === "Waiting"
                        ? "bg-primary/10 text-primary"
                        : "bg-surface-2 text-muted-foreground",
                  )}
                >
                  {status}
                </span>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            <div className="rounded-xl border border-border p-3">
              <div className="text-[10px] text-muted-foreground">Collections this week</div>
              <div className="mt-1 text-lg font-semibold tracking-tight">₹3,18,400</div>
              <Sparkline />
            </div>
            <div className="rounded-xl border border-border p-3">
              <div className="text-[10px] text-muted-foreground">Recall reminders</div>
              <div className="mt-2 space-y-1.5">
                {["WhatsApp sent · 42", "Confirmed · 31"].map((r) => (
                  <div key={r} className="flex items-center gap-2 text-[10px]">
                    <span className="size-1.5 rounded-full bg-gradient-brand" />
                    {r}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Sparkline() {
  const bars = [30, 44, 38, 62, 52, 74, 66, 88];
  return (
    <div className="mt-3 flex h-10 items-end gap-1">
      {bars.map((b, i) => (
        <span
          key={i}
          className="flex-1 rounded-sm bg-gradient-brand opacity-80"
          style={{ height: `${b}%` }}
        />
      ))}
    </div>
  );
}

/* ---------- Website preview mock ---------- */

export function WebsiteMock({ label = "Clinic" }: { label?: string }) {
  return (
    <div className="p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="size-4 rounded-md bg-ink" />
          <span className="text-[10px] font-semibold">{label}</span>
        </div>
        <div className="hidden gap-3 sm:flex">
          {["About", "Services", "Contact"].map((i) => (
            <span key={i} className="text-[9px] text-muted-foreground">
              {i}
            </span>
          ))}
        </div>
        <span className="rounded-full bg-ink px-2.5 py-1 text-[9px] text-background">Book</span>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-[1.2fr_1fr]">
        <div>
          <div className="h-2.5 w-4/5 rounded-full bg-foreground/85" />
          <div className="mt-2 h-2.5 w-3/5 rounded-full bg-foreground/85" />
          <div className="mt-3 h-1.5 w-full rounded-full bg-border" />
          <div className="mt-1.5 h-1.5 w-2/3 rounded-full bg-border" />
          <div className="mt-4 flex gap-2">
            <span className="rounded-full bg-gradient-brand px-3 py-1 text-[9px] text-primary-foreground">
              Book a visit
            </span>
            <span className="rounded-full border border-border px-3 py-1 text-[9px] text-muted-foreground">
              WhatsApp
            </span>
          </div>
        </div>
        <div className="h-24 rounded-xl border border-border bg-surface" />
      </div>
      <div className="mt-5 grid grid-cols-3 gap-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="rounded-lg border border-border p-2.5">
            <div className="h-1.5 w-2/3 rounded-full bg-foreground/70" />
            <div className="mt-1.5 h-1 w-full rounded-full bg-border" />
            <div className="mt-1 h-1 w-4/5 rounded-full bg-border" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- CRM / workflow mock ---------- */

export function CrmMock() {
  const cols = [
    ["New enquiry", ["Batch 2026 · Pune", "Website form", "WhatsApp"]],
    ["Follow-up", ["Call scheduled", "Demo sent"]],
    ["Enrolled", ["Fees paid", "Onboarded"]],
  ] as const;
  return (
    <div className="p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <div className="text-[11px] font-semibold">Admissions pipeline</div>
        <div className="flex gap-1.5">
          {["Automations 6", "Live"].map((t) => (
            <span
              key={t}
              className="rounded-full border border-border px-2 py-0.5 text-[9px] text-muted-foreground"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2.5">
        {cols.map(([title, items]) => (
          <div key={title} className="rounded-xl bg-surface p-2">
            <div className="px-1 pb-2 text-[9px] font-medium text-muted-foreground">{title}</div>
            <div className="space-y-1.5">
              {items.map((it) => (
                <div
                  key={it}
                  className="rounded-lg border border-border bg-background p-2 shadow-soft"
                >
                  <div className="truncate text-[9px] font-medium">{it}</div>
                  <div className="mt-1.5 h-1 w-2/3 rounded-full bg-border" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Floating card ---------- */

export function FloatCard({
  title,
  value,
  className,
  accent = "brand",
}: {
  title: string;
  value: string;
  className?: string;
  accent?: "brand" | "teal";
}) {
  return (
    <div
      className={cn(
        "glass rounded-xl border border-border px-3.5 py-2.5 shadow-lift",
        className,
      )}
    >
      <div className="flex items-center gap-2">
        <span
          className={cn(
            "size-1.5 rounded-full",
            accent === "teal" ? "bg-teal" : "bg-gradient-brand",
          )}
        />
        <span className="text-[10px] text-muted-foreground">{title}</span>
      </div>
      <div className="mt-0.5 text-sm font-semibold tracking-tight">{value}</div>
    </div>
  );
}
