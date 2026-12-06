import { Languages } from "lucide-react";
import {
  LANGUAGES,
  isLanguageCode,
  useLanguage,
} from "@/i18n";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface LanguageSelectProps {
  compact?: boolean;
}

export function LanguageSelect({ compact = false }: LanguageSelectProps) {
  const { language, setLanguage, t } = useLanguage();
  const currentLanguage = LANGUAGES.find((option) => option.code === language) ?? LANGUAGES[0];

  return (
    <Select
      value={language}
      onValueChange={(value) => {
        if (isLanguageCode(value)) setLanguage(value);
      }}
    >
      <SelectTrigger
        aria-label={t("Choose a language")}
        className={compact ? "h-9 w-[5.5rem] gap-1.5 px-2.5" : "w-full"}
      >
        <Languages aria-hidden="true" className="size-4 shrink-0 text-primary" />
        {compact ? <span>{currentLanguage.short}</span> : <SelectValue />}
      </SelectTrigger>
      <SelectContent align="end">
        {LANGUAGES.map((option) => (
          <SelectItem key={option.code} value={option.code}>
            {option.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}