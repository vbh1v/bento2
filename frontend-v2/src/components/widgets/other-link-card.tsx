'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useProfileStore } from '@/stores/profile-store';
import { useUIStore } from '@/stores/ui-store';
import { api } from '@/lib/api';
import { WidgetCard } from './widget-card';
import type { LinksWidget } from '@/types/profile';

interface OtherLinkCardProps {
  widget: LinksWidget;
  username: string;
}

export function OtherLinkCard({ widget, username }: OtherLinkCardProps) {
  const isSameUser = useUIStore((s) => s.isSameUser);
  const updateWidget = useProfileStore((s) => s.updateWidget);
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(widget.userName || widget.baseUrl);
  const [editUrl, setEditUrl] = useState(widget.link || '');

  const handleSave = async () => {
    setIsEditing(false);
    const updatedUrl = editUrl.trim();
    let hostname = widget.hostname;
    try {
      hostname = new URL(updatedUrl).hostname;
    } catch {
      // Keep existing hostname
    }

    const updatedWidget = {
      ...widget,
      userName: editTitle,
      link: updatedUrl,
      hostname,
    };
    updateWidget(widget.id, updatedWidget as never);
    try {
      await api.put(`/profile/${username}`, updatedWidget);
    } catch {
      // Non-critical
    }
  };

  const cardContent = (
    <div className="w-full h-full p-4">
      <div className="px-2 pt-2">
        <div className="h-10 w-10 p-2 rounded-md flex items-center justify-center border dark:border-gray-600 shadow-sm">
          <Image
            src={widget.logo || '/link.svg'}
            width={44}
            height={44}
            alt="logo"
            className="rounded-lg"
          />
        </div>
      </div>
      {isEditing ? (
        <div className="px-2 mt-1">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
            placeholder="Title"
            className="font-bold w-full bg-transparent border-b dark:border-gray-600 focus:outline-none py-1 text-[0.875rem] leading-[1.2rem] dark:text-white"
            autoFocus
          />
          <input
            type="text"
            value={editUrl}
            onChange={(e) => setEditUrl(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
            onBlur={handleSave}
            placeholder="https://..."
            className="w-full bg-transparent border-b dark:border-gray-600 focus:outline-none py-1 text-[0.75rem] text-gray-500 dark:text-gray-400 leading-4 mt-1"
          />
        </div>
      ) : (
        <>
          <div className="mt-1 font-bold p-2 w-full rounded-lg py-1 text-[0.875rem] leading-[1.2rem] max-h-[calc(100%-6rem)] line-clamp-2 dark:text-white">
            {widget.userName || widget.baseUrl}
          </div>
          <p className="text-[0.75rem] text-gray-500 dark:text-gray-400 line-clamp-2 px-2 leading-4">
            {widget.hostname}
          </p>
        </>
      )}
    </div>
  );

  return (
    <WidgetCard widget={widget} username={username}>
      {isSameUser ? (
        <div
          onClick={() => !isEditing && setIsEditing(true)}
          className="cursor-pointer w-full h-full"
        >
          {cardContent}
        </div>
      ) : (
        <Link href={widget.link || '#'} target="_blank">
          {cardContent}
        </Link>
      )}
    </WidgetCard>
  );
}
