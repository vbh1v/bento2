'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { useProfileStore } from '@/stores/profile-store';
import { useUIStore } from '@/stores/ui-store';
import { api } from '@/lib/api';

interface AvatarProps {
  username: string;
}

export function Avatar({ username }: AvatarProps) {
  const avatar = useProfileStore((s) => s.avatar);
  const setAvatar = useProfileStore((s) => s.setAvatar);
  const isSameUser = useUIStore((s) => s.isSameUser);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isSameUser) return;
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = async () => {
      try {
        const res = await api.post(`/profile/avatar/${username}`, {
          avatar: reader.result,
        });
        const { profile } = res.data;
        if (profile?.avatar) setAvatar(profile.avatar);
      } catch {
        // Upload error
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await api.put(`/profile/avatar/${username}`);
      setAvatar(null);
    } catch {
      // Delete error
    } finally {
      setIsDeleting(false);
    }
  };

  if (!avatar && !isSameUser) return null;

  return (
    <div
      className={`flex-shrink-0 group border-gray-border w-[7.5rem] h-[7.5rem] xl:w-[11.5rem] xl:h-[11.5rem] text-center ${
        isSameUser ? 'cursor-pointer' : ''
      } relative rounded-full border-dashed ${
        !avatar ? 'border-2' : ''
      } bg-[#f7f7f7] dark:bg-[#2a2a2a] dark:border-gray-600`}
    >
      <div className="w-full h-full flex items-center group justify-center absolute top-0 left-0">
        {avatar ? (
          <Image
            src={avatar}
            alt="Avatar"
            width={1024}
            height={1024}
            className="h-full w-full object-cover rounded-full"
          />
        ) : (
          <div className="flex flex-col items-center">
            <svg
              className="text-[3rem] text-[#dedede] w-12 h-12"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 4a1 1 0 0 1 1 1v6h6a1 1 0 1 1 0 2h-6v6a1 1 0 1 1-2 0v-6H5a1 1 0 1 1 0-2h6V5a1 1 0 0 1 1-1z" />
            </svg>
            <span className="text-[#6c6c6c] dark:text-gray-400 text-sm">
              Add Avatar
            </span>
          </div>
        )}

        {/* Upload button */}
        {isSameUser && (
          <button
            onClick={() => fileInputRef.current?.click()}
            className="absolute bottom-0 left-0 xl:bottom-2 xl:left-2 xl:hidden xl:group-hover:flex w-[34px] h-[34px] rounded-full bg-white shadow-lg cursor-pointer hover:bg-gray-100 transition-all duration-200 flex items-center justify-center z-50"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M9 16C5.13401 16 2 12.866 2 9C2 5.13401 5.13401 2 9 2C12.866 2 16 5.13401 16 9C16 12.866 12.866 16 9 16ZM0 9C0 4.02944 4.02944 0 9 0C13.9706 0 18 4.02944 18 9C18 13.9706 13.9706 18 9 18C4.02944 18 0 13.9706 0 9ZM9 5C9.28141 5 9.53568 5.11624 9.7174 5.30333L12.7071 8.29304C13.0976 8.68357 13.0976 9.31673 12.7071 9.70726C12.3166 10.0978 11.6834 10.0978 11.2929 9.70726L10 8.41436V12C10 12.5523 9.55228 13 9 13C8.44772 13 8 12.5523 8 12V8.41436L6.70711 9.70726C6.31658 10.0978 5.68342 10.0978 5.29289 9.70726C4.90237 9.31673 4.90237 8.68357 5.29289 8.29304L8.2826 5.30333C8.46432 5.11624 8.71859 5 9 5Z"
                fill="#000"
              />
            </svg>
          </button>
        )}

        {/* Delete button */}
        {isSameUser && avatar && (
          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="absolute bottom-0 right-0 xl:bottom-2 xl:right-2 xl:hidden xl:group-hover:flex w-[34px] h-[34px] rounded-full bg-white shadow-lg cursor-pointer hover:bg-gray-100 transition-all duration-200 flex items-center justify-center z-50"
          >
            <Image src="/delete.svg" alt="delete" width={16} height={16} />
          </button>
        )}
      </div>

      {isSameUser && (
        <input
          type="file"
          ref={fileInputRef}
          accept="image/*"
          className="hidden"
          onChange={handleFileSelect}
        />
      )}
    </div>
  );
}
