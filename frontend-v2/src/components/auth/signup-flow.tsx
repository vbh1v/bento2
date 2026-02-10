'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Cookies from 'js-cookie';
import { toast } from 'sonner';
import { api } from '@/lib/api';
import { useUIStore } from '@/stores/ui-store';
import type { SignupResponse } from '@/types/api';

// Step 0: Claim username
function ClaimUsername({
  username,
  setUsername,
  onNext,
}: {
  username: string;
  setUsername: (v: string) => void;
  onNext: () => void;
}) {
  const [isAlreadyExist, setIsAlreadyExist] = useState(false);

  useEffect(() => {
    if (!username) {
      setIsAlreadyExist(false);
      return;
    }
    const timeout = setTimeout(async () => {
      try {
        await api.get(`/auth/checkusername/${username}`);
        setIsAlreadyExist(false);
      } catch {
        setIsAlreadyExist(true);
      }
    }, 300);
    return () => clearTimeout(timeout);
  }, [username]);

  return (
    <>
      <h1 className="font-bold text-[32px] leading-[40px]">
        First, claim your unique link
      </h1>
      <p className="mt-4 font-normal text-[20px] leading-9 text-[#6c6c6c]">
        The good ones are still available!
      </p>
      <form
        className="w-full"
        onSubmit={(e) => {
          e.preventDefault();
          if (username && !isAlreadyExist) onNext();
        }}
      >
        <div className="mt-20 rounded-xl w-full">
          <div className="flex items-center w-full">
            <div className="pl-3 py-4 sm:py-3 rounded-l-xl h-full text-[#6c6c6c] text-[16px] sm:text-[14px] leading-5 bg-[#f7f7f7] -mr-[0.625rem] z-[2]">
              bento.me/
            </div>
            <div className="w-full">
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="yourname"
                type="text"
                className="w-full p-4 sm:p-3 rounded-r-xl focus:outline-none text-[16px] sm:text-[14px] leading-5 text-[#6c6c6c] bg-[#f7f7f7]"
              />
            </div>
          </div>
        </div>
        <div className="mt-4 h-[58px] sm:h-[48px]">
          {username && !isAlreadyExist && (
            <button
              type="submit"
              className="hover:shadow-lg transition-all duration-150 text-[0.875rem] leading-5 font-bold text-white bg-black hover:bg-black/80 h-full w-full py-2 px-[0.625rem] rounded-xl"
            >
              Grab my Link
            </button>
          )}
          {isAlreadyExist && (
            <p className="text-red-500 text-[14px] mt-2">
              This username seems to be taken already...
              <br />
              Try something similar.
            </p>
          )}
        </div>
      </form>
      <Link
        href="/login"
        className="text-[#6c6c6c] mt-8 inline-block text-[12px] leading-4"
      >
        or Log in
      </Link>
    </>
  );
}

// Step 1: Email + Password
function CreateAccount({
  username,
  email,
  setEmail,
  password,
  setPassword,
  onBack,
  onSignUp,
  isSubmitting,
}: {
  username: string;
  email: string;
  setEmail: (v: string) => void;
  password: string;
  setPassword: (v: string) => void;
  onBack: () => void;
  onSignUp: () => void;
  isSubmitting: boolean;
}) {
  const [showPassword, setShowPassword] = useState(false);
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  const handleGoogleSignIn = () => {
    document.cookie = `name=${username}`;
    window.location.href = `${API_URL}/auth/google`;
  };

  return (
    <>
      <button
        onClick={onBack}
        className="text-[28px] cursor-pointer text-[#6c6c6c] self-start"
        aria-label="Go back"
      >
        &larr;
      </button>
      <p className="mt-4 font-normal text-[16px] text-[#6c6c6c]">
        <span>bento.me/</span>
        <span>{username}</span>
        <span> is yours!</span>
      </p>
      <h1 className="font-bold text-[32px] leading-[40px] mt-2">
        Now, Create your account
      </h1>
      <form
        className="w-full"
        onSubmit={(e) => {
          e.preventDefault();
          onSignUp();
        }}
      >
        <div className="mt-20 rounded-xl w-full">
          <div className="flex flex-col sm:flex-row items-center w-full gap-3">
            <div className="w-full">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="w-full p-4 sm:p-3 bg-[#f7f7f7] rounded-lg focus:outline-none text-[16px] sm:text-[14px] leading-5 text-[#6c6c6c]"
              />
            </div>
            <div className="w-full flex bg-[#f7f7f7] rounded-r-lg pr-2 items-center rounded-l-lg">
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                className="w-full p-4 sm:p-3 rounded-r-lg focus:outline-none text-[16px] sm:text-[14px] bg-[#f7f7f7] leading-5 text-[#6c6c6c] rounded-l-md"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="rounded bg-white shadow px-[15px] sm:px-3 py-[9px] sm:py-[5px] text-[0.75rem] font-bold leading-4 w-[60px] h-fit cursor-pointer"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>
        </div>
        <div className="ml-[2px] h-16 flex items-center text-sm leading-6 font-bold">
          OR
        </div>
        <div className="h-[58px] sm:h-[45px]">
          {email ? (
            <button
              type="submit"
              disabled={isSubmitting}
              className="hover:shadow-lg transition-all duration-150 text-[0.875rem] leading-5 font-bold text-white bg-black hover:bg-black/80 h-full w-full py-2 px-[0.625rem] rounded-xl disabled:opacity-50"
            >
              {isSubmitting ? 'Creating account...' : 'Create account'}
            </button>
          ) : (
            <button
              type="button"
              onClick={handleGoogleSignIn}
              className="hover:shadow-lg transition-all duration-150 text-[14px] leading-5 font-bold text-white bg-[#1D9BF0] h-full w-full py-2 px-[0.625rem] rounded-xl flex items-center justify-center"
            >
              <svg
                className="mr-2 w-4 h-4"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Sign in with Google
            </button>
          )}
        </div>
      </form>
    </>
  );
}

export function SignupFlow() {
  const router = useRouter();
  const setFirstTime = useUIStore((s) => s.setFirstTime);

  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const nextStep = useCallback(() => {
    setDirection(1);
    setStep((s) => s + 1);
  }, []);

  const prevStep = useCallback(() => {
    setDirection(-1);
    setStep((s) => s - 1);
  }, []);

  const handleSignUp = useCallback(async () => {
    if (!email || !password || !username) {
      toast.error('Please fill all fields');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await api.post<SignupResponse>('/auth/signup', {
        email,
        password,
        username,
      });

      Cookies.set('jwt', res.data.token, {
        expires: 15,
        path: '/',
        secure: true,
        sameSite: 'None',
      });

      setFirstTime(true);
      toast.success('Signed up successfully');
      router.push(`/${username}`);
    } catch (error: unknown) {
      const message =
        (error as { response?: { data?: { message?: string } } })?.response
          ?.data?.message || 'Server error';
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  }, [email, password, username, router, setFirstTime]);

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
            <ClaimUsername
              username={username}
              setUsername={setUsername}
              onNext={nextStep}
            />
          )}
          {step === 1 && (
            <CreateAccount
              username={username}
              email={email}
              setEmail={setEmail}
              password={password}
              setPassword={setPassword}
              onBack={prevStep}
              onSignUp={handleSignUp}
              isSubmitting={isSubmitting}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
