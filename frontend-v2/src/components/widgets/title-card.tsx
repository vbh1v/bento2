'use client';

import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { useProfileStore } from '@/stores/profile-store';
import { useUIStore } from '@/stores/ui-store';
import { api } from '@/lib/api';
import type { TitleWidget } from '@/types/profile';

interface TitleCardProps {
  widget: TitleWidget;
  username: string;
}

export function TitleCard({ widget, username }: TitleCardProps) {
  const isSameUser = useUIStore((s) => s.isSameUser);
  const updateWidget = useProfileStore((s) => s.updateWidget);
  const removeWidget = useProfileStore((s) => s.removeWidget);
  const titleRef = useRef<HTMLDivElement>(null);
  const [isPlaceholder, setIsPlaceholder] = useState(false);

  useEffect(() => {
    if (!widget.content?.trim()) setIsPlaceholder(true);
  }, [widget.content]);

  const handleBlur = () => {
    if (!isSameUser) return;
    const text = titleRef.current?.textContent?.trim() ?? '';
    if (!text) setIsPlaceholder(true);
    updateWidget(widget.id, { content: text } as never);
    api
      .put(`/profile/${username}`, { ...widget, content: text })
      .catch(() => {});
  };

  const handleFocus = () => {
    setIsPlaceholder(false);
    titleRef.current?.focus();
  };

  const handleDelete = async () => {
    if (!isSameUser) return;
    removeWidget(widget.id);
    try {
      await api.delete(`/profile/${username}/${widget.id}`);
    } catch {
      // Non-critical
    }
  };

  return (
    <div className="w-[375px] xl:w-[820px] rounded-[16px] p-2 relative border border-transparent group bg-white dark:bg-transparent transition-all duration-200 ease-in-out hover:shadow-lg hover:border-[#e3e3e3]">
      {isSameUser ? (
        <div
          ref={titleRef}
          onBlur={handleBlur}
          contentEditable
          suppressContentEditableWarning
          className="xl:max-w-[790px] xl:min-w-[10rem] max-w-[355px] truncate text-ellipsis focus:text-clip h-[44px] cursor-text w-fit pl-4 pr-8 py-2 text-xl bg-transparent outline-none rounded-lg transition-all duration-200 text-[#000] dark:text-white font-bold text-[24px] hover:bg-[#f5f5f5]"
        >
          {widget.content}
        </div>
      ) : (
        <div className="xl:max-w-[790px] xl:min-w-[10rem] max-w-[355px] text-ellipsis truncate h-[44px] w-fit pl-4 pr-8 py-2 text-xl bg-transparent rounded-lg text-[#000] dark:text-white font-bold text-[24px]">
          {widget.content}
        </div>
      )}

      {isPlaceholder && isSameUser && (
        <div
          onClick={handleFocus}
          className="absolute top-0 left-2 w-[9rem] hover:bg-[#f5f5f5] my-2 p-2 rounded-lg text-xl cursor-text text-[#afafaf]"
        >
          Add Title...
        </div>
      )}

      {isSameUser && (
        <button
          onClick={handleDelete}
          className="absolute hidden group-hover:flex items-center justify-center -top-4 -left-4 w-9 h-9 rounded-full bg-white dark:bg-[#2a2a2a] shadow-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600"
        >
          <Image src="/delete.svg" alt="delete" width={16} height={16} />
        </button>
      )}
    </div>
  );
}
