"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useLocale } from "@/lib/locale-context";
import { LOCALES, LOCALE_LABELS } from "@/types/i18n";
import type { Locale } from "@/types/i18n";
import { GENDERS, labelFor } from "@/lib/constants";

interface SettingsFormProps {
  initialDisplayName: string;
  initialBusinessName: string;
  initialUiLanguage: Locale;
  initialOutputLanguage: Locale;
  initialBirthDate: string;
  initialGender: string;
}

export function SettingsForm({
  initialDisplayName,
  initialBusinessName,
  initialUiLanguage,
  initialOutputLanguage,
  initialBirthDate,
  initialGender,
}: SettingsFormProps) {
  const { locale, t, setLocale } = useLocale();
  const router = useRouter();
  const [displayName, setDisplayName] = useState(initialDisplayName);
  const [businessName, setBusinessName] = useState(initialBusinessName);
  const [uiLanguage, setUiLanguage] = useState<Locale>(initialUiLanguage);
  const [outputLanguage, setOutputLanguage] = useState<Locale>(initialOutputLanguage);
  const [birthDate, setBirthDate] = useState(initialBirthDate);
  const [gender, setGender] = useState(initialGender || GENDERS[0].value);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    setError(null);

    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setSaving(false);
      return;
    }

    const { error: updateError } = await supabase
      .from("users_profile")
      .update({
        display_name: displayName || null,
        business_name: businessName || null,
        ui_language: uiLanguage,
        output_language: outputLanguage,
        birth_date: birthDate || null,
        gender: gender || null,
        updated_at: new Date().toISOString(),
      })
      .eq("user_id", user.id);

    setSaving(false);

    if (updateError) {
      setError(t("error_generic"));
      return;
    }

    setLocale(uiLanguage);
    setSaved(true);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="glass-card border-t border-gold-400/20 space-y-4 max-w-md">
      <div>
        <label className="premium-label">{t("displayName")}</label>
        <input
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          className="premium-input"
        />
      </div>
      <div>
        <label className="premium-label">{t("businessName")}</label>
        <input
          value={businessName}
          onChange={(e) => setBusinessName(e.target.value)}
          className="premium-input"
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="premium-label">{t("birthDate")}</label>
          <input
            type="date"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
            className="premium-input"
          />
        </div>
        <div>
          <label className="premium-label">{t("gender")}</label>
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="premium-input"
          >
            {GENDERS.map((g) => (
              <option key={g.value} value={g.value}>
                {labelFor(GENDERS, g.value, locale)}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label className="premium-label">{t("uiLanguage")}</label>
        <select
          value={uiLanguage}
          onChange={(e) => setUiLanguage(e.target.value as Locale)}
          className="premium-input"
        >
          {LOCALES.map((l) => (
            <option key={l} value={l}>
              {LOCALE_LABELS[l]}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="premium-label">{t("outputLanguage")}</label>
        <select
          value={outputLanguage}
          onChange={(e) => setOutputLanguage(e.target.value as Locale)}
          className="premium-input"
        >
          {LOCALES.map((l) => (
            <option key={l} value={l}>
              {LOCALE_LABELS[l]}
            </option>
          ))}
        </select>
      </div>

      {error && <p className="text-sm text-red-400">{error}</p>}
      {saved && <p className="text-sm text-gold-300">{t("saved")}</p>}

      <button type="submit" disabled={saving} className="premium-btn w-full">
        {t("save")}
      </button>
    </form>
  );
}
