"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, GraduationCap, ShieldCheck, UserPlus } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";

export default function RegisterPage() {
  const router = useRouter();
  const { refresh } = useAuth();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    phone: "",
    college: "",
    acceptTerms: false,
    activityConsent: true,
    emailConsent: true,
    whatsappConsent: false,
  });

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    if (!formData.acceptTerms) {
      toast.error("Please accept the terms of service to proceed.");
      return;
    }
    if (formData.password.length < 8) {
      toast.error("Password must be at least 8 characters long.");
      return;
    }
    if (formData.whatsappConsent && !formData.phone.trim()) {
      toast.error("Please provide a phone number if you consent to WhatsApp messages.");
      return;
    }

    setLoading(true);
    try {
      await api.post("/auth/register", {
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        password: formData.password,
        phone: formData.phone.trim() || undefined,
        college: formData.college.trim() || undefined,
        acceptTerms: true,
        activityConsent: formData.activityConsent,
        emailConsent: formData.emailConsent,
        whatsappConsent: formData.whatsappConsent,
      });

      toast.success("Account registered successfully! Welcome to ProjectShelf.");
      await refresh();
      router.push("/student/saved");
    } catch (err: any) {
      toast.error(err.message || "Registration failed. Please check your inputs.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page flex min-h-[80vh] items-center justify-center py-12">
      <div className="w-full max-w-lg rounded-2xl border border-border/80 bg-card p-8 shadow-sm">
        <div className="text-center">
          <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <GraduationCap className="size-6" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-bold text-foreground">Create Student Account</h1>
          <p className="mt-1 text-xs text-muted-foreground">
            Save projects, track mentorship enquiries, and receive custom academic recommendations.
          </p>
        </div>

        <form onSubmit={handleRegister} className="mt-8 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="reg-name" className="block text-xs font-medium text-foreground">Full Name *</label>
              <input
                id="reg-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                placeholder="e.g. Ananya Sen"
                className="field mt-1 text-xs"
              />
            </div>

            <div>
              <label htmlFor="reg-email" className="block text-xs font-medium text-foreground">Email Address *</label>
              <input
                id="reg-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="ananya@college.edu"
                className="field mt-1 text-xs"
              />
            </div>
          </div>

          <div>
            <label htmlFor="reg-password" className="block text-xs font-medium text-foreground">Password * (Min 8 characters)</label>
            <div className="relative mt-1">
              <input
                id="reg-password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                required
                minLength={8}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="••••••••••••"
                className="field pr-9 text-xs"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-muted-foreground transition-colors hover:text-foreground"
              >
                {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="reg-college" className="block text-xs font-medium text-foreground">College / University</label>
              <input
                id="reg-college"
                name="college"
                type="text"
                autoComplete="organization"
                value={formData.college}
                onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                placeholder="e.g. VTU, Pune University"
                className="field mt-1 text-xs"
              />
            </div>

            <div>
              <label htmlFor="reg-phone" className="block text-xs font-medium text-foreground">WhatsApp / Phone Number</label>
              <input
                id="reg-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="e.g. 9876543210"
                className="field mt-1 text-xs"
              />
            </div>
          </div>

          {/* Privacy & Consent Checklist */}
          <div className="mt-4 rounded-lg border border-border/80 bg-secondary/30 p-4 space-y-3 text-xs">
            <h3 className="font-semibold text-foreground flex items-center gap-1.5 text-[0.6875rem] uppercase tracking-wider text-muted-foreground">
              <ShieldCheck className="size-3.5 text-primary" />
              <span>Privacy & Communication Consent</span>
            </h3>

            <label className="flex items-start gap-2.5 text-muted-foreground">
              <input
                type="checkbox"
                required
                checked={formData.acceptTerms}
                onChange={(e) => setFormData({ ...formData, acceptTerms: e.target.checked })}
                className="mt-0.5 rounded border-input"
              />
              <span>
                I agree to the <Link href="/terms" className="text-primary hover:underline">Terms of Service</Link> and <Link href="/privacy" className="text-primary hover:underline">Privacy Policy</Link>. *
              </span>
            </label>

            <label className="flex items-start gap-2.5 text-muted-foreground">
              <input
                type="checkbox"
                checked={formData.activityConsent}
                onChange={(e) => setFormData({ ...formData, activityConsent: e.target.checked })}
                className="mt-0.5 rounded border-input"
              />
              <span>
                Allow anonymous activity tracking to improve my project recommendations.
              </span>
            </label>

            <label className="flex items-start gap-2.5 text-muted-foreground">
              <input
                type="checkbox"
                checked={formData.emailConsent}
                onChange={(e) => setFormData({ ...formData, emailConsent: e.target.checked })}
                className="mt-0.5 rounded border-input"
              />
              <span>
                Send me occasional emails about new projects in my preferred categories.
              </span>
            </label>

            <label className="flex items-start gap-2.5 text-muted-foreground">
              <input
                type="checkbox"
                checked={formData.whatsappConsent}
                onChange={(e) => setFormData({ ...formData, whatsappConsent: e.target.checked })}
                className="mt-0.5 rounded border-input"
              />
              <span>
                Send me project alerts via WhatsApp (requires phone number).
              </span>
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full mt-2"
          >
            <UserPlus className="size-4" />
            <span>{loading ? "Creating Account..." : "Create Student Account"}</span>
          </button>
        </form>

        <div className="mt-6 border-t border-border/60 pt-4 text-center text-xs text-muted-foreground">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-primary hover:underline">
            Sign In here
          </Link>
        </div>
      </div>
    </div>
  );
}

