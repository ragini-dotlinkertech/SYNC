import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, Mail, Lock } from 'lucide-react';
import { LabeledInput as Input } from '@sync-platform/ui';
import { LabeledSelect as Select } from '@sync-platform/ui';
import { Button, Alert, AlertDescription } from '@sync-platform/ui';
import { GoogleLoginButton } from '@sync-platform/auth';
import { AuthLayout } from '../../layouts/AuthLayout';
import { useAuthStore } from '../../store/authStore';
import { LAB_PARTNER_DEMO_CREDENTIALS } from '../../constants/mockData';

const loginSchema = z.object({
  email: z.string().email('Please enter a valid laboratory staff email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  facilityCode: z.string().min(1, 'Please select your laboratory diagnostic hub'),
});

type LoginFormData = z.infer<typeof loginSchema>;

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login, loginWithGoogle, error } = useAuthStore();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      facilityCode: 'SH-ACC-RIDGE',
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    const ok = await login(data.email, data.password, { facilityCode: data.facilityCode });
    if (!ok) return;
    navigate('/auth/otp');
  };

  const onGoogleLogin = async () => {
    await loginWithGoogle();
    navigate('/dashboard');
  };

  const useLabPartnerDemo = () => {
    setValue('email', LAB_PARTNER_DEMO_CREDENTIALS.email, { shouldValidate: true });
    setValue('password', LAB_PARTNER_DEMO_CREDENTIALS.password, { shouldValidate: true });
    setValue('facilityCode', LAB_PARTNER_DEMO_CREDENTIALS.facilityCode, { shouldValidate: true });
  };

  return (
    <AuthLayout>
      <div className="w-full bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-xl shadow-zinc-900/5 p-6 sm:p-8 space-y-6">
        {/* Header */}
        <div className="space-y-1.5 lg:hidden">
          <img src={`${import.meta.env.BASE_URL}logo.png`} alt="Synk Health" className="h-9 w-auto object-contain mx-auto" />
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
              { label: 'Synk Demo Laboratory', value: 'SH-DEMO' },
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

          {error ? (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          ) : null}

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

        {/* Demo Access */}
        <div className="rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700 bg-zinc-50/70 dark:bg-zinc-800/40 p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">
            Demo Access
          </p>
          <div className="mt-2 space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
            <p className="font-semibold text-zinc-800 dark:text-zinc-200">Lab Partner Demo</p>
            <p>
              Email:{' '}
              <span className="font-mono text-zinc-900 dark:text-zinc-100">
                {LAB_PARTNER_DEMO_CREDENTIALS.email}
              </span>
            </p>
            <p>
              Password:{' '}
              <span className="font-mono text-zinc-900 dark:text-zinc-100">
                {LAB_PARTNER_DEMO_CREDENTIALS.password}
              </span>
            </p>
            <p>
              Facility:{' '}
              <span className="font-mono text-zinc-900 dark:text-zinc-100">
                {LAB_PARTNER_DEMO_CREDENTIALS.facilityLabel}
              </span>
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="mt-3 w-full"
            onClick={useLabPartnerDemo}
          >
            Use Lab Partner Demo
          </Button>
        </div>

        {/* Security Compliance Footer */}
        <div className="p-3 bg-brand-50/70 dark:bg-zinc-800/60 rounded-xl border border-brand-200/60 dark:border-zinc-700/60 text-[11px] text-brand-800 dark:text-zinc-400 flex items-center gap-2 lg:hidden">
          <ShieldCheck className="w-4 h-4 text-brand-600 dark:text-brand-400 flex-shrink-0" />
          <span>AHPC Ghana Compliant • Encrypted Laboratory Data Session</span>
        </div>
      </div>
    </AuthLayout>
  );
};
