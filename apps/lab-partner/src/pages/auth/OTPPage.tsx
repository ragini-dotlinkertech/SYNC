import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, ArrowLeft, RefreshCw } from 'lucide-react';
import { Button, InputOTP, InputOTPGroup, InputOTPSlot } from '@sync-platform/ui';
import { AuthLayout } from '../../layouts/AuthLayout';
import { useAuthStore } from '../../store/authStore';

export const OTPPage: React.FC = () => {
  const navigate = useNavigate();
  const { verifyOtp, pendingEmail } = useAuthStore();
  const [error, setError] = useState<string | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(false);
  const [resent, setResent] = useState(false);
  const [code, setCode] = useState('');

  const handleComplete = async (value: string) => {
    setIsLoading(true);
    setError(undefined);

    const success = await verifyOtp(value);
    setIsLoading(false);
    if (success) {
      navigate('/dashboard');
    } else {
      setError('Invalid authentication code. Enter 123456 for demo.');
    }
  };

  const handleCodeChange = (value: string) => {
    setCode(value);
    if (value.length === 6) handleComplete(value);
  };

  const handleResend = () => {
    setResent(true);
    setTimeout(() => setResent(false), 3000);
  };

  return (
    <AuthLayout>
      <div className="w-full bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-xl shadow-zinc-900/5 p-6 sm:p-8 space-y-6 text-center">
        <button
          onClick={() => navigate('/auth/login')}
          className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-500 hover:text-zinc-900 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Login
        </button>

        <div className="w-12 h-12 rounded-xl bg-linear-to-br from-brand-500 to-brand-700 text-white font-bold flex items-center justify-center mx-auto shadow-sm shadow-brand-900/25">
          <ShieldCheck className="w-6 h-6" />
        </div>

        <div>
          <h2 className="font-display text-xl font-bold text-zinc-900 dark:text-zinc-100">One-Time Password Verification</h2>
          <p className="text-xs text-zinc-500 mt-1">
            We sent a 6-digit security passkey to <strong className="text-zinc-800 dark:text-zinc-200">{pendingEmail || 'e.oseibonsu@synkhealth.lab.gh'}</strong>
          </p>
        </div>

        <div className="py-2 flex flex-col items-center gap-2">
          <InputOTP maxLength={6} value={code} onChange={handleCodeChange} aria-label="Verification code">
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
          {error ? <span className="text-xs text-destructive">{error}</span> : null}
        </div>

        <div className="space-y-3">
          <p className="text-xs text-zinc-500">
            Didn't receive the SMS or authenticator code?{' '}
            <button
              onClick={handleResend}
              disabled={resent}
              className="text-brand-700 dark:text-brand-400 font-bold hover:underline inline-flex items-center gap-1"
            >
              <RefreshCw className={`w-3 h-3 ${resent ? 'animate-spin' : ''}`} />
              {resent ? 'Code Resent!' : 'Resend Code'}
            </button>
          </p>

          <Button
            variant="default"
            size="lg"
            className="w-full"
            isLoading={isLoading}
            onClick={() => handleComplete('123456')}
          >
            Verify & Enter Portal (Demo 123456)
          </Button>
        </div>
      </div>
    </AuthLayout>
  );
};
