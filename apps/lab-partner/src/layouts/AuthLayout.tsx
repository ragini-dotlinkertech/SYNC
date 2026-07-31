import React from 'react';
import { ShieldCheck } from 'lucide-react';

interface AuthLayoutProps {
  children: React.ReactNode;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen w-full flex bg-zinc-50 dark:bg-zinc-950">
      {/* Left Brand Panel — ombre hero, hidden below lg */}
      <div className="hidden lg:flex lg:w-[42%] xl:w-[38%] relative flex-col justify-between p-10 text-white overflow-hidden bg-linear-to-br from-brand-800 via-brand-700 to-brand-400">
        <div className="absolute -top-24 -right-16 w-72 h-72 rounded-full bg-brand-300/30 blur-3xl" aria-hidden />
        <div className="absolute -bottom-28 -left-16 w-80 h-80 rounded-full bg-brand-950/50 blur-3xl" aria-hidden />

        <div className="relative inline-flex bg-white rounded-lg px-3 py-2 shadow-sm w-fit">
          <img src="/logo.png" alt="Synk Health" className="h-6 w-auto object-contain" />
        </div>

        <div className="relative space-y-4">
          <h2 className="font-display text-3xl font-bold leading-tight text-balance">
            Precision diagnostics, delivered on time, every time.
          </h2>
          <p className="text-sm text-brand-50/80 max-w-sm">
            Secure order tracking, result validation and turnaround analytics for Ghana&apos;s leading laboratory
            diagnostic hubs.
          </p>
        </div>

        <div className="relative flex items-center gap-2 text-[11px] text-brand-50/75 font-semibold">
          <ShieldCheck className="w-4 h-4 shrink-0" />
          AHPC Ghana Compliant • Encrypted Laboratory Data Session
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
};
