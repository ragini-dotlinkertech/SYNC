import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, CheckCircle2 } from 'lucide-react';
import { LabeledInput as Input } from '@sync-platform/ui';
import { Button } from '@sync-platform/ui';
import { AuthLayout } from '../../layouts/AuthLayout';

export const ResetPasswordPage: React.FC = () => {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [completed, setCompleted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password && password === confirmPassword) {
      setCompleted(true);
      setTimeout(() => navigate('/auth/login'), 1500);
    }
  };

  return (
    <AuthLayout>
      <div className="w-full bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-xl shadow-zinc-900/5 p-6 sm:p-8 space-y-6">
        <div>
          <h2 className="font-display text-xl font-bold text-zinc-900 dark:text-zinc-100">Set New Password</h2>
          <p className="text-xs text-zinc-500 mt-1">Ensure your new password contains at least 8 characters.</p>
        </div>

        {completed ? (
          <div className="p-4 bg-brand-50 dark:bg-brand-950/40 border border-brand-200 dark:border-brand-800 rounded-xl space-y-2 text-center">
            <CheckCircle2 className="w-8 h-8 text-brand-600 dark:text-brand-400 mx-auto" />
            <p className="text-sm font-bold text-brand-900 dark:text-brand-200">Password Updated Successfully!</p>
            <p className="text-xs text-brand-800 dark:text-brand-300">Redirecting to login...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="New Password"
              type="password"
              required
              leftIcon={<Lock className="w-4 h-4" />}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Input
              label="Confirm New Password"
              type="password"
              required
              leftIcon={<Lock className="w-4 h-4" />}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              error={password && confirmPassword && password !== confirmPassword ? 'Passwords do not match' : undefined}
            />
            <Button type="submit" variant="default" size="lg" className="w-full">
              Update Password & Sign In
            </Button>
          </form>
        )}
      </div>
    </AuthLayout>
  );
};
