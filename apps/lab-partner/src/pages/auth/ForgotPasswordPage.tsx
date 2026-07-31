import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { LabeledInput as Input } from '@sync-platform/ui';
import { Button } from '@sync-platform/ui';
import { AuthLayout } from '../../layouts/AuthLayout';

export const ForgotPasswordPage: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <AuthLayout>
      <div className="w-full bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-xl shadow-zinc-900/5 p-6 sm:p-8 space-y-6">
        <Link
          to="/auth/login"
          className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-500 hover:text-zinc-900 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Login
        </Link>

        <div>
          <h2 className="font-display text-xl font-bold text-zinc-900 dark:text-zinc-100">Reset Staff Account Password</h2>
          <p className="text-xs text-zinc-500 mt-1">
            Enter your registered Synk Health laboratory email address to receive password reset instructions.
          </p>
        </div>

        {submitted ? (
          <div className="p-4 bg-brand-50 dark:bg-brand-950/40 border border-brand-200 dark:border-brand-800 rounded-xl space-y-2 text-center">
            <CheckCircle2 className="w-8 h-8 text-brand-600 dark:text-brand-400 mx-auto" />
            <h3 className="text-sm font-bold text-brand-900 dark:text-brand-200">Reset Link Dispatched</h3>
            <p className="text-xs text-brand-800 dark:text-brand-300">
              Check your inbox for <strong>{email}</strong>. Follow the instructions to reset your password.
            </p>
            <Button variant="outline" size="sm" onClick={() => navigate('/auth/reset-password')} className="mt-2">
              Proceed to Reset Screen
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Staff Email Address"
              type="email"
              required
              leftIcon={<Mail className="w-4 h-4" />}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.oseibonsu@synkhealth.lab.gh"
            />
            <Button type="submit" variant="default" size="lg" className="w-full">
              Send Reset Instructions
            </Button>
          </form>
        )}
      </div>
    </AuthLayout>
  );
};
