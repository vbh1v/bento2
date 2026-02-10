'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useProfileStore } from '@/stores/profile-store';
import { useUIStore } from '@/stores/ui-store';
import { api } from '@/lib/api';
import { WidgetCard } from './widget-card';
import type { SocialLinkWidget } from '@/types/profile';

interface SocialLinkCardProps {
  widget: SocialLinkWidget;
  username: string;
}

export function SocialLinkCard({ widget, username }: SocialLinkCardProps) {
  const isSameUser = useUIStore((s) => s.isSameUser);
  const updateWidget = useProfileStore((s) => s.updateWidget);

  const link = widget.isFullUrl
    ? widget.userName
    : `https://${widget.baseUrl}.com/${widget.userName}`;

  const displayText = widget.isFullUrl
    ? (() => {
        try {
          return new URL(widget.userName).hostname;
        } catch {
          return widget.userName;
        }
      })()
    : widget.userName;

  const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!isSameUser) return;
    const newUserName = e.currentTarget.innerText.trim();
    updateWidget(widget.id, { userName: newUserName } as never);
    api
      .put(`/profile/${username}`, { ...widget, userName: newUserName })
      .catch(() => {});
  };

  return (
    <WidgetCard widget={widget} username={username}>
      <div className="w-full h-full p-4">
        <div className="px-2 pt-2">
          <div className="h-12 w-12">
            <Image src={widget.logo} width={44} height={44} alt="logo" />
          </div>
        </div>
        {isSameUser && !widget.isFullUrl ? (
          <div
            onBlur={handleBlur}
            contentEditable
            suppressContentEditableWarning
            className="mt-1 font-bold focus:outline-none p-2 w-full hover:bg-[#f5f5f5] hover:cursor-text rounded-lg py-1 text-[0.875rem] leading-[1.2rem] max-h-[calc(100%-6rem)] line-clamp-2 dark:text-white"
          >
            {displayText}
          </div>
        ) : (
          <div className="mt-1 font-bold p-2 w-full dark:text-white rounded-lg py-1 text-[0.875rem] leading-[1.2rem] max-h-[calc(100%-6rem)] line-clamp-2">
            {displayText}
          </div>
        )}
        <Link href={link} target="_blank">
          <button
            className="absolute bottom-5 left-5 text-[#f5f5f5] text-[0.75rem] leading-4 font-bold py-[7px] px-[21px] rounded-md"
            style={{ backgroundColor: widget.bgColor }}
          >
            Visit
          </button>
        </Link>
      </div>
    </WidgetCard>
  );
}
