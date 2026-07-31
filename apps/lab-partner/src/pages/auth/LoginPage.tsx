import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, Mail, Lock } from 'lucide-react';
import { LabeledInput as Input } from '@sync-platform/ui';
import { LabeledSelect as Select } from '@sync-platform/ui';
import { Button } from '@sync-platform/ui';
import { GoogleLoginButton } from '@sync-platform/auth';
import { AuthLayout } from '../../layouts/AuthLayout';
import { useAuthStore } from '../../store/authStore';

const loginSchema = z.object({
  email: z.string().email('Please enter a valid laboratory staff email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  facilityCode: z.string().min(1, 'Please select your laboratory diagnostic hub'),
});

type LoginFormData = z.infer<typeof loginSchema>;

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login, loginWithGoogle } = useAuthStore();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      facilityCode: 'SH-ACC-RIDGE',
    },
  });

  const onSubmit = (data: LoginFormData) => {
    login(data.email);
    navigate('/auth/otp');
  };

  const onGoogleLogin = async () => {
    await loginWithGoogle();
    navigate('/dashboard');
  };

  return (
    <AuthLayout>
      <div className="w-full bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-xl shadow-zinc-900/5 p-6 sm:p-8 space-y-6">
        {/* Header */}
        <div className="space-y-1.5 lg:hidden">
          <img src="/logo.png" alt="Synk Health" className="h-9 w-auto object-contain mx-auto" />
        </div>
        <div className="text-center space-y-1.5">
          <h1 className="font-display text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Welcome back
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Sign in to the Synk Health Lab Partner Portal
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Staff Email Address"
            type="email"
            placeholder="e.oseibonsu@synkhealth.lab.gh"
            leftIcon={<Mail className="w-4 h-4" />}
            error={errors.email?.message}
            {...register('email')}
          />

          <Input
            label="Password"
            type="password"
            placeholder="password123"
            leftIcon={<Lock className="w-4 h-4" />}
            error={errors.password?.message}
            {...register('password')}
          />

          <Select
            label="Assigned Diagnostic Facility"
            options={[
              { label: 'Synk Health Diagnostic Hub — Ridge Cantonments, Accra', value: 'SH-ACC-RIDGE' },
              { label: 'Synk Health Regional Lab — Ahodwo, Kumasi', value: 'SH-KMS-AHODWO' },
              { label: 'Synk Health Referral Center — Fijai, Takoradi', value: 'SH-TKD-FIJAI' },
            ]}
            error={errors.facilityCode?.message}
            {...register('facilityCode')}
          />

          <div className="flex items-center justify-between text-xs pt-1">
            <label className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400 cursor-pointer">
              <input type="checkbox" defaultChecked className="rounded border-zinc-300 dark:border-zinc-600 dark:bg-zinc-800 text-brand-600 accent-brand-600 focus:ring-brand-500" />
              Remember this workstation
            </label>
            <Link to="/auth/forgot-password" className="text-brand-700 dark:text-brand-400 font-semibold hover:underline">
              Forgot password?
            </Link>
          </div>

          <Button type="submit" variant="default" size="lg" className="w-full mt-2" isLoading={isSubmitting}>
            Continue to Multi-Factor Verification
          </Button>
        </form>

        <div className="flex items-center gap-3 text-xs text-zinc-400">
          <div className="h-px flex-1 bg-zinc-200 dark:bg-zinc-700" />
          or
          <div className="h-px flex-1 bg-zinc-200 dark:bg-zinc-700" />
        </div>

        <GoogleLoginButton className="w-full" onClick={onGoogleLogin} />

        {/* Security Compliance Footer */}
        <div className="p-3 bg-brand-50/70 dark:bg-zinc-800/60 rounded-xl border border-brand-200/60 dark:border-zinc-700/60 text-[11px] text-brand-800 dark:text-zinc-400 flex items-center gap-2 lg:hidden">
          <ShieldCheck className="w-4 h-4 text-brand-600 dark:text-brand-400 flex-shrink-0" />
          <span>AHPC Ghana Compliant • Encrypted Laboratory Data Session</span>
        </div>
      </div>
    </AuthLayout>
  );
};
