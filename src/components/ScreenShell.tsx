import type { ReactNode } from "react";
import { WifiOff } from "lucide-react";
import { BottomNav } from "./BottomNav";
import { LanguageSelect } from "./LanguageSelect";
import { useLanguage } from "@/i18n";

interface ScreenShellProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  online?: boolean;
  pendingCount?: number;
  /** ISO time of the last successful sync, shown while offline. */
  lastSynced?: string | null;
  action?: ReactNode;
}

export function ScreenShell({
  title,
  subtitle,
  children,
  online = true,
  pendingCount = 0,
  lastSynced,
  action,
}: ScreenShellProps) {
  const { t } = useLanguage();

  return (
    <div className="bg-veld min-h-dvh">
      <div className="nav-content-bottom-safe mx-auto max-w-md px-4 pt-6">
        <header className="mb-5 flex items-start justify-between gap-3">
          <div>
            <h1 className="display text-3xl leading-none text-gold-gradient">{t(title)}</h1>
            {subtitle ? (
              <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
            ) : null}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <LanguageSelect compact />
            {action}
          </div>
        </header>

        {!online || pendingCount > 0 ? (
          <div className="mb-4 flex items-start gap-2 rounded-xl border border-primary/40 bg-primary/10 px-3 py-2 text-xs text-primary">
            <WifiOff className="mt-0.5 size-4 shrink-0" />
            <span>
              {online
                ? `${t("Syncing")} ${pendingCount} ${t(pendingCount === 1 ? "offline sighting" : "offline sightings")}…`
                : `${t("Offline")} — ${t("everything you do is saved on your phone")}${
                    pendingCount ? ` (${pendingCount} ${t("waiting")})` : ""
                  }.`}
              {!online && lastSynced ? (
                <span className="block text-primary/80">
                  {t("Scores last updated")} {new Date(lastSynced).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              ) : null}
            </span>
          </div>
        ) : null}

        {children}
      </div>
      <BottomNav />
    </div>
  );
}

