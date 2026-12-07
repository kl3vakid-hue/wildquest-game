import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, Binoculars, Smartphone } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/Button";
import { AvatarPicker } from "@/components/AvatarPicker";
import { LanguageSelect } from "@/components/LanguageSelect";
import { syncMyProfile } from "@/services/gameService";
import { useLanguage } from "@/i18n";
import {
  getDeviceId,
  loadSession,
  recalledAvatar,
  recalledName,
  rememberAvatar,
  rememberName,
} from "@/utils/session";

export const Route = createFileRoute("/profile")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "My Profile — WildQuest" },
      {
        name: "description",
        content: "Set the name other trackers see and rejoin the game you already have open on this device.",
      },
      { property: "og:title", content: "My Profile — WildQuest" },
      {
        property: "og:description",
        content: "Manage your tracker name and rejoin your active WildQuest game.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Profile,
});

function Profile() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [deviceId, setDeviceId] = useState("");
  const [hasSession, setHasSession] = useState(false);
  const [avatar, setAvatar] = useState("");

  useEffect(() => {
    setName(recalledName());
    setAvatar(recalledAvatar());
    setDeviceId(getDeviceId());
    setHasSession(Boolean(loadSession()));
  }, []);

  return (
    <main className="bg-veld min-h-screen">
      <div className="mx-auto max-w-md px-5 py-8">
        <button
          onClick={() => navigate({ to: "/" })}
          className="mb-6 flex items-center gap-2 text-sm text-muted-foreground"
        >
          <ArrowLeft className="size-4" /> {t("Back")}
        </button>

        <h1 className="display text-4xl text-gold-gradient">{t("My Profile")}</h1>

        <section className="surface mt-6 p-4">
          <p className="mb-2 text-sm font-semibold text-foreground">{t("App language")}</p>
          <LanguageSelect />
        </section>

        <div className="mt-6">
          <AvatarPicker
            value={avatar}
            onChange={(v) => {
              try {
                rememberAvatar(v);
                setAvatar(v ?? "");
                void syncMyProfile(getDeviceId(), null, v).catch(() => {});
                toast.success(t(v ? "Profile picture saved" : "Profile picture removed"));
              } catch {
                toast.error(t("Photo too large to save on this device"));
              }
            }}
          />
        </div>

        <div className="mt-6 space-y-3">
          <input
            className="w-full rounded-2xl border border-border bg-input px-4 py-3.5 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            placeholder={t("Tracker name")}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Button
            onClick={() => {
              if (!name.trim()) {
                toast.error(t("Enter a name first"));
                return;
              }
              rememberName(name.trim());
              void syncMyProfile(getDeviceId(), name.trim(), avatar || null).catch(() => {});
              toast.success(t("Name saved"));
            }}
          >
            {t("Save Name")}
          </Button>

          {hasSession ? (
            <Button variant="secondary" onClick={() => navigate({ to: "/game" })}>
              <Binoculars className="size-5" /> {t("Back to My Game")}
            </Button>
          ) : null}
        </div>

        <div className="surface mt-8 p-4">
          <p className="flex items-center gap-2 text-xs uppercase tracking-wide text-muted-foreground">
            <Smartphone className="size-4" /> {t("Device ID")}
          </p>
          <p className="mt-1 break-all font-mono text-xs text-foreground/70">{deviceId}</p>
          <p className="mt-2 text-xs text-muted-foreground">
            {t("Your progress is tied to this device, so no sign-up is needed.")}
          </p>
        </div>
      </div>
    </main>
  );
}
