"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useLocale } from "@/lib/locale-context";
import { LanguageSwitcher } from "@/components/language-switcher";
import { CosmicBackground } from "@/components/ui/CosmicBackground";
import { APP_NAME } from "@/types/i18n";
import { GENDERS, labelFor } from "@/lib/constants";

export default function LoginPage() {
  const { locale, t } = useLocale();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mode, setMode] = useState<"signin" | "signup">(
    searchParams.get("mode") === "signup" ? "signup" : "signin"
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [gender, setGender] = useState(GENDERS[0].value);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setNotice(null);

    const supabase = createClient();

    if (mode === "signin") {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      setLoading(false);
      if (signInError) {
        setError(signInError.message);
        return;
      }
      const redirectTo = searchParams.get("redirectTo") || "/dashboard";
      router.push(redirectTo);
      router.refresh();
    } else {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            display_name: displayName || null,
            birth_date: birthDate || null,
            gender: gender || null,
          },
        },
      });
      setLoading(false);
      if (signUpError) {
        setError(signUpError.message);
        return;
      }
      if (data.session) {
        const redirectTo = searchParams.get("redirectTo") || "/dashboard";
        router.push(redirectTo);
        router.refresh();
        return;
      }
      setNotice(t("signupEmailConfirmNotice"));
    }
  }

  return (
    <div className="min-h-screen relative flex items-center justify-center px-4 py-10">
      <CosmicBackground />

      <div className="w-full max-w-sm relative">
        <div className="flex justify-end mb-3">
          <LanguageSwitcher />
        </div>

        <div className="text-center mb-6">
          <div className="w-16 h-16 mx-auto rounded-full border border-gold-400/40 bg-white/5 flex items-center justify-center text-3xl mb-4">
            🔮
          </div>
          <h1 className="text-2xl font-bold text-gold-300 tracking-wide mb-1">
            {APP_NAME[locale]}
          </h1>
          <p className="text-sm text-navy-200">{t("tagline")}</p>
        </div>

        <div className="glass-card border-t border-gold-400/20">
          <p className="text-center text-sm text-navy-300 mb-6">
            {mode === "signup" ? t("signup_title") : t("login_title")}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "signup" && (
              <>
                <div>
                  <label className="premium-label">{t("displayName")}</label>
                  <input
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    className="premium-input"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
              </>
            )}

            <div>
              <label className="premium-label">{t("email")}</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="premium-input"
              />
            </div>
            <div>
              <label className="premium-label">{t("password")}</label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="premium-input"
              />
            </div>

            {error && <p className="text-sm text-red-400">{error}</p>}
            {notice && <p className="text-sm text-gold-300">{notice}</p>}

            <button type="submit" disabled={loading} className="premium-btn w-full">
              {loading ? t("generating") : mode === "signin" ? t("login_submit") : t("signup_submit")}
            </button>
          </form>

          <button
            type="button"
            onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
            className="mt-4 text-sm text-gold-300 hover:underline w-full text-center"
          >
            {mode === "signin" ? t("login_signup_toggle") : t("login_signin_toggle")}
          </button>
        </div>
      </div>
    </div>
  );
}
