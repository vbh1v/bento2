'use client';

import { useRef, useState } from 'react';
import { useProfileStore } from '@/stores/profile-store';
import { useUIStore } from '@/stores/ui-store';
import { api } from '@/lib/api';
import { WidgetCard } from './widget-card';
import type { TextWidget } from '@/types/profile';

interface TextCardProps {
  widget: TextWidget;
  username: string;
}

export function TextCard({ widget, username }: TextCardProps) {
  const isSameUser = useUIStore((s) => s.isSameUser);
  const updateWidget = useProfileStore((s) => s.updateWidget);
  const [value, setValue] = useState(widget.content ?? '');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (!isSameUser) return;
    const newValue = e.target.value;
    setValue(newValue);
    updateWidget(widget.id, { content: newValue } as never);
    api
      .put(`/profile/${username}`, { ...widget, content: newValue })
      .catch(() => {});
  };

  const handleActivate = () => {
    if (!isSameUser) return;
    updateWidget(widget.id, { content: '' } as never);
    setValue('');
    api
      .put(`/profile/${username}`, { ...widget, content: '' })
      .catch(() => {});
  };

  // Uninitialized placeholder (only for owner)
  if (widget.content == null && isSameUser) {
    return (
      <div
        onClick={handleActivate}
        className="flex-shrink-0 bg-[#f7f7f7] h-[175px] w-[175px] border-gray-border rounded-[1.5rem] border-dashed text-center cursor-pointer relative border-2"
      >
        <div className="w-full h-full flex items-center justify-center absolute top-0 left-0 flex-col">
          <span className="text-2xl">T</span>
          <p className="mt-1 font-bold text-[14px]">Add Text</p>
        </div>
      </div>
    );
  }

  if (widget.content == null) return null;

  const lineClamp =
    widget.height === 2
      ? 'line-clamp-1'
      : widget.height === 4 || widget.height === 5
        ? 'line-clamp-[13]'
        : 'line-clamp-5';

  return (
    <WidgetCard widget={widget} username={username}>
      <div className={`h-full w-full overflow-hidden p-2 ${isSameUser ? 'group-hover:bg-[#f5f5f5]' : ''} rounded-lg`}>
        <textarea
          ref={textareaRef}
          placeholder="Add Note"
          onChange={handleChange}
          readOnly={!isSameUser}
          value={value}
          className={`w-full h-full scrollbar-hide focus:outline-none dark:text-white dark:bg-transparent ${
            isSameUser ? 'group-hover:bg-[#f5f5f5]' : ''
          } leading-snug resize-none rounded overflow-y-auto ${lineClamp} text-[1.25rem] leading-[132%] focus:line-clamp-none`}
        />
      </div>
    </WidgetCard>
  );
}
