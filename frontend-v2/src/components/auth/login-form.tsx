'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Cookies from 'js-cookie';
import { toast } from 'sonner';
import { api } from '@/lib/api';
import { loginSchema, type LoginInput } from '@/lib/validators';
import { useUIStore } from '@/stores/ui-store';
import type { LoginResponse } from '@/types/api';

export function LoginForm() {
  const router = useRouter();
  const setFirstTime = useUIStore((s) => s.setFirstTime);
  const [showPassword, setShowPassword] = useState(false);
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  const {
    register,
    handleSubmit,
    watch,
    formState: { isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });

  const emailValue = watch('email');

  const onSubmit = async (data: LoginInput) => {
    try {
      const res = await api.post<LoginResponse>('/auth/signin', {
        email: data.email,
        password: data.password,
      });

      Cookies.set('jwt', res.data.token, {
        expires: 15,
        path: '/',
        secure: true,
        sameSite: 'None',
      });

      toast.success('Logged in successfully');
      setFirstTime(false);
      router.push(`/${res.data.username}`);
    } catch (error: unknown) {
      const message =
        error instanceof Error
          ? error.message
          : (error as { response?: { data?: { message?: string } } })?.response
              ?.data?.message || 'Server error';
      toast.error(message);
    }
  };

  const handleGoogleLogin = () => {
    window.location.href = `${API_URL}/auth/google`;
  };

  return (
    <div className="flex flex-col h-fit max-w-[448px] w-full">
      <h1 className="font-bold text-[32px] leading-[40px] mt-2">
        Log in to your Bento
      </h1>
      <p className="mt-4 font-normal text-[20px] leading-9 text-[#6c6c6c]">
        Good to have you back!
      </p>
      <form onSubmit={handleSubmit(onSubmit)} className="w-full">
        <div className="mt-20 rounded-xl w-full">
          <div className="flex flex-col sm:flex-row items-center w-full gap-3">
            <div className="w-full">
              <input
                {...register('email')}
                type="email"
                placeholder="Email address"
                className="w-full p-4 sm:p-3 bg-[#f7f7f7] rounded-lg focus:outline-none text-[16px] sm:text-[14px] leading-5 text-[#6c6c6c]"
              />
            </div>
            <div className="w-full flex bg-[#f7f7f7] rounded-r-lg pr-2 items-center rounded-l-lg">
              <input
                {...register('password')}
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
        <Link
          href="/reset-password"
          className="mt-3 ml-[2px] text-[13px] leading-4 underline text-[#768CFF] inline-block"
        >
          Reset Password
        </Link>
        <div className="ml-[2px] h-16 flex items-center text-sm leading-6 font-bold">
          OR
        </div>
        <div className="h-[58px] sm:h-[45px]">
          {emailValue ? (
            <button
              type="submit"
              disabled={isSubmitting}
              className="hover:shadow-lg transition-all duration-150 text-[0.875rem] leading-5 font-bold text-white bg-black hover:bg-black/80 h-full w-full py-2 px-[0.625rem] rounded-xl disabled:opacity-50"
            >
              {isSubmitting ? 'Logging in...' : 'Log in'}
            </button>
          ) : (
            <button
              type="button"
              onClick={handleGoogleLogin}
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
      <Link
        href="/signup"
        className="text-[#6c6c6c] mt-8 ml-[2px] text-[12px] leading-4"
      >
        or sign up
      </Link>
    </div>
  );
}
