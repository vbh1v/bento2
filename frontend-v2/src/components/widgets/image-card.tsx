'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useProfileStore } from '@/stores/profile-store';
import { useUIStore } from '@/stores/ui-store';
import { api } from '@/lib/api';
import { WidgetCard } from './widget-card';
import type { ImageWidget } from '@/types/profile';

interface ImageCardProps {
  widget: ImageWidget;
  username: string;
}

export function ImageCard({ widget, username }: ImageCardProps) {
  const isSameUser = useUIStore((s) => s.isSameUser);
  const updateWidget = useProfileStore((s) => s.updateWidget);
  const [, setUploading] = useState(false);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isSameUser) return;
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const reader = new FileReader();
    reader.onload = async (ev) => {
      const imgUrl = ev.target?.result as string;
      updateWidget(widget.id, { imgUrl } as never);
      try {
        await api.put(`/profile/${username}`, { ...widget, imgUrl });
      } catch {
        // Non-critical
      } finally {
        setUploading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  // Uninitialized placeholder (only for owner)
  if (!widget.imgUrl || widget.imgUrl === 'null') {
    if (!isSameUser) return null;
    return (
      <div className="flex-shrink-0 bg-[#f7f7f7] h-[175px] w-[175px] border-gray-border rounded-[1.5rem] border-dashed text-center cursor-pointer relative border-2">
        <div className="w-full h-full flex items-center justify-center absolute top-0 left-0 flex-col">
          <span className="text-2xl">+</span>
          <p className="mt-1 font-bold text-[14px]">Add Image</p>
          <input
            type="file"
            accept="image/*"
            className="w-full h-full rounded-lg absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 cursor-pointer opacity-0"
            onChange={handleFileSelect}
          />
        </div>
      </div>
    );
  }

  return (
    <WidgetCard widget={widget} username={username}>
      <div className="flex-shrink-0 bg-[#f7f7f7] border-gray-border rounded-[1.5rem] border-dashed w-full h-full text-center relative">
        <div className="w-full h-full flex items-center justify-center absolute top-0 left-0 flex-col">
          <Image
            src={widget.imgUrl}
            alt="widget image"
            width={1024}
            height={1024}
            className="h-full w-full object-cover bg-white dark:bg-[#2a2a2a] rounded-[1.5rem]"
          />
        </div>
        {isSameUser && (
          <input
            type="file"
            accept="image/*"
            className="w-[80%] h-[60%] absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 cursor-pointer opacity-0"
            onChange={handleFileSelect}
          />
        )}
      </div>
    </WidgetCard>
  );
}
