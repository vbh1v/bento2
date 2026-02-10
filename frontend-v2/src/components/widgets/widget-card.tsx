'use client';

import Image from 'next/image';
import { api } from '@/lib/api';
import { useProfileStore } from '@/stores/profile-store';
import { useUIStore } from '@/stores/ui-store';
import type { Widget, WidgetSize } from '@/types/profile';
import { cn } from '@/lib/utils';

interface WidgetCardProps {
  widget: Widget;
  username: string;
  children: React.ReactNode;
  className?: string;
}

const WIDTH_CLASSES: Record<WidgetSize, string> = {
  1: 'xs:w-[175px] w-[calc(50vw-2rem)]',
  2: 'xs:w-[377px] xl:w-[388px] w-[calc(100vw-2rem)]',
  3: 'xs:w-[377px] xl:w-[388px] w-[calc(100vw-2rem)]',
  4: 'xs:w-[175px] w-[calc(50vw-2rem)]',
  5: 'xs:w-[377px] xl:w-[388px] w-[calc(100vw-2rem)]',
};

const HEIGHT_CLASSES: Record<WidgetSize, string> = {
  1: 'h-[calc(50vw-2rem)] xs:h-[175px]',
  2: 'h-[65px]',
  3: 'h-[calc(50vw-2rem)] xs:h-[175px]',
  4: 'h-[calc(100vw-2rem)] xs:h-[377px] xl:h-[388px]',
  5: 'h-[calc(100vw-2rem)] xs:h-[377px] xl:h-[388px]',
};

const RESIZE_ICONS: { size: WidgetSize; w: string; h: string; rounded: string }[] = [
  { size: 1, w: 'w-3', h: 'h-3', rounded: 'rounded-[2px]' },
  { size: 2, w: 'w-5', h: 'h-2', rounded: 'rounded-[2px]' },
  { size: 3, w: 'w-5', h: 'h-3', rounded: 'rounded-[2px]' },
  { size: 4, w: 'w-2', h: 'h-5', rounded: 'rounded-[2px]' },
  { size: 5, w: 'w-5', h: 'h-5', rounded: 'rounded' },
];

export function WidgetCard({
  widget,
  username,
  children,
  className,
}: WidgetCardProps) {
  const isSameUser = useUIStore((s) => s.isSameUser);
  const removeWidget = useProfileStore((s) => s.removeWidget);
  const updateWidget = useProfileStore((s) => s.updateWidget);
  const updateSocialLink = useProfileStore((s) => s.updateSocialLink);

  const handleDelete = async () => {
    if (widget.type === 'socialLink') {
      updateSocialLink(widget.baseUrl as never, {
        isAdded: false,
        userName: '',
      });
    }
    removeWidget(widget.id);
    try {
      await api.delete(`/profile/${username}/${widget.id}`);
    } catch {
      // Non-critical: widget already removed from UI
    }
  };

  const handleResize = async (size: WidgetSize) => {
    updateWidget(widget.id, { width: size, height: size } as Partial<Widget>);
    try {
      await api.put(
        `/profile/resize/${username}/${widget.id}/${size}/${size}`
      );
    } catch {
      // Non-critical: UI already updated
    }
  };

  return (
    <div className="relative flex-1 group">
      <div
        className={cn(
          WIDTH_CLASSES[widget.width],
          HEIGHT_CLASSES[widget.height],
          'bg-white dark:bg-[#2a2a2a] dark:border-gray-700 relative rounded-[24px] border shadow-lg transition-all duration-500',
          widget.type === 'text' && 'p-3',
          className
        )}
      >
        {children}
      </div>

      {/* Delete button */}
      {isSameUser && (
        <button
          onClick={handleDelete}
          className="absolute hidden group-hover:flex items-center justify-center -top-4 -left-4 w-9 h-9 rounded-full bg-white dark:bg-[#2a2a2a] shadow-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600"
        >
          <Image src="/delete.svg" alt="delete" width={16} height={16} />
        </button>
      )}

      {/* Resize controls */}
      {isSameUser && (
        <div className="absolute hidden bottom-[-30px] group-hover:flex w-fit left-1/2 -translate-x-1/2 bg-black shadow-lg rounded-lg transition-all duration-300 items-center p-2 gap-2 z-10">
          {RESIZE_ICONS.map(({ size, w, h, rounded }) => {
            const isActive =
              widget.width === size && widget.height === size;
            return (
              <button
                key={size}
                onClick={() => handleResize(size)}
                className={cn(
                  'w-7 h-7 flex items-center justify-center rounded cursor-pointer',
                  isActive ? 'bg-white' : 'bg-black'
                )}
              >
                <div
                  className={cn(
                    w,
                    h,
                    'border-2',
                    rounded,
                    isActive ? 'border-black' : 'border-white'
                  )}
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
