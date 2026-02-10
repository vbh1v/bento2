'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { api } from '@/lib/api';

// Step 0: Enter email
function EnterEmail({
  email,
  setEmail,
  onNext,
}: {
  email: string;
  setEmail: (v: string) => void;
  onNext: () => void;
}) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail) return;

    setIsSubmitting(true);
    setErrorMessage('');
    try {
      await api.post('/auth/forgot-password', { email });
      onNext();
    } catch (error: unknown) {
      const message =
        (error as { response?: { data?: { message?: string } } })?.response
          ?.data?.message || 'An error occurred. Please try again.';
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <h1 className="font-bold text-[32px] leading-[40px]">
        Reset your password
      </h1>
      <p className="mt-4 font-normal text-[20px] leading-9 text-[#6c6c6c]">
        Enter your email address and we&apos;ll send you an OTP to reset your
        password.
      </p>
      <form className="w-full" onSubmit={handleSubmit}>
        <div className="mt-20 rounded-xl w-full">
          <div className="flex items-center w-full">
            <div className="w-full">
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                type="email"
                className="w-full p-4 sm:p-3 rounded-xl focus:outline-none text-[16px] sm:text-[14px] leading-5 text-[#6c6c6c] bg-[#f7f7f7]"
              />
            </div>
          </div>
        </div>
        {errorMessage && (
          <p className="text-red-500 text-[14px] mt-2">{errorMessage}</p>
        )}
        <div className="mt-4 h-[58px] sm:h-[48px]">
          <button
            type="submit"
            disabled={!isValidEmail || isSubmitting}
            className={`transition-all duration-150 text-[0.875rem] leading-5 font-bold text-white h-full w-full py-2 px-[0.625rem] rounded-xl ${
              isValidEmail && !isSubmitting
                ? 'bg-black hover:bg-black/80 hover:shadow-lg'
                : 'bg-gray-400 cursor-not-allowed'
            }`}
          >
            {isSubmitting ? 'Sending...' : 'Send Reset OTP'}
          </button>
        </div>
      </form>
    </>
  );
}

// Step 1: Enter OTP
function VerifyOtp({
  otp,
  setOtp,
  email,
  onNext,
}: {
  otp: string;
  setOtp: (v: string) => void;
  email: string;
  onNext: () => void;
}) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isValid = otp.length === 6 && /^\d+$/.test(otp);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;

    setIsSubmitting(true);
    try {
      await api.post('/auth/verify-reset-otp', { otp, email });
      onNext();
    } catch (error: unknown) {
      const message =
        (error as { response?: { data?: { message?: string } } })?.response
          ?.data?.message || 'Invalid OTP. Please try again.';
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <h1 className="font-bold text-[32px] leading-[40px]">Enter OTP</h1>
      <p className="mt-4 font-normal text-[20px] leading-9 text-[#6c6c6c]">
        We&apos;ve sent a 6-digit code to your email. Please enter it below.
      </p>
      <form className="w-full" onSubmit={handleSubmit}>
        <div className="mt-20 rounded-xl w-full">
          <div className="flex items-center w-full">
            <div className="w-full">
              <input
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="Enter 6-digit OTP"
                type="text"
                maxLength={6}
                className="w-full p-4 sm:p-3 rounded-xl focus:outline-none text-[16px] sm:text-[14px] leading-5 text-[#6c6c6c] bg-[#f7f7f7]"
              />
            </div>
          </div>
        </div>
        <div className="mt-4 h-[58px] sm:h-[48px]">
          <button
            type="submit"
            disabled={!isValid || isSubmitting}
            className={`transition-all duration-150 text-[0.875rem] leading-5 font-bold text-white h-full w-full py-2 px-[0.625rem] rounded-xl ${
              isValid && !isSubmitting
                ? 'bg-black hover:bg-black/80 hover:shadow-lg'
                : 'bg-gray-400 cursor-not-allowed'
            }`}
          >
            {isSubmitting ? 'Verifying...' : 'Verify OTP'}
          </button>
        </div>
      </form>
    </>
  );
}

// Step 2: Set new password
function SetNewPassword({
  otp,
  email,
}: {
  otp: string;
  email: string;
}) {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const isValid =
    password.length >= 8 && password === confirmPassword;

  const getValidationMessage = () => {
    if (password && password.length < 8) {
      return 'Password must be at least 8 characters long';
    }
    if (confirmPassword && password !== confirmPassword) {
      return 'Passwords do not match';
    }
    return '';
  };

  const validationMsg = getValidationMessage();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;

    setIsSubmitting(true);
    setErrorMessage('');
    try {
      await api.post('/auth/reset-password', {
        otp,
        email,
        newPassword: password,
      });
      toast.success('Password reset successfully');
      router.push('/login');
    } catch (error: unknown) {
      const message =
        (error as { response?: { data?: { message?: string } } })?.response
          ?.data?.message || 'An error occurred. Please try again.';
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <h1 className="font-bold text-[32px] leading-[40px]">
        Set New Password
      </h1>
      <p className="mt-4 font-normal text-[20px] leading-9 text-[#6c6c6c]">
        Please enter your new password and confirm it below.
      </p>
      <form className="w-full" onSubmit={handleSubmit}>
        <div className="mt-12 space-y-4">
          <div className="rounded-xl w-full">
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="New Password"
              type="password"
              className="w-full p-4 sm:p-3 rounded-xl focus:outline-none text-[16px] sm:text-[14px] leading-5 text-[#6c6c6c] bg-[#f7f7f7]"
            />
          </div>
          <div className="rounded-xl w-full">
            <input
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm New Password"
              type="password"
              className="w-full p-4 sm:p-3 rounded-xl focus:outline-none text-[16px] sm:text-[14px] leading-5 text-[#6c6c6c] bg-[#f7f7f7]"
            />
          </div>
        </div>
        {(validationMsg || errorMessage) && (
          <p className="text-red-500 text-[14px] mt-2">
            {validationMsg || errorMessage}
          </p>
        )}
        <div className="mt-4 h-[58px] sm:h-[48px]">
          <button
            type="submit"
            disabled={!isValid || isSubmitting}
            className={`transition-all duration-150 text-[0.875rem] leading-5 font-bold text-white h-full w-full py-2 px-[0.625rem] rounded-xl ${
              isValid && !isSubmitting
                ? 'bg-black hover:bg-black/80 hover:shadow-lg'
                : 'bg-gray-400 cursor-not-allowed'
            }`}
          >
            {isSubmitting ? 'Resetting...' : 'Set New Password'}
          </button>
        </div>
      </form>
    </>
  );
}

export function ResetFlow() {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');

  const nextStep = useCallback(() => {
    setDirection(1);
    setStep((s) => s + 1);
  }, []);

  return (
    <div className="flex flex-col h-fit max-w-[448px] w-full">
      <AnimatePresence initial={false} mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 100 * direction }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          {step === 0 && (
            <EnterEmail email={email} setEmail={setEmail} onNext={nextStep} />
          )}
          {step === 1 && (
            <VerifyOtp
              otp={otp}
              setOtp={setOtp}
              email={email}
              onNext={nextStep}
            />
          )}
          {step === 2 && <SetNewPassword otp={otp} email={email} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
