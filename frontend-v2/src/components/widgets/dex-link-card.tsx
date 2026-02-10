'use client';

import { DEX_CONFIGS } from '@/constants';
import { WidgetCard } from './widget-card';
import type { DexLinkWidget } from '@/types/profile';

interface DexLinkCardProps {
  widget: DexLinkWidget;
  username: string;
}

export function DexLinkCard({ widget, username }: DexLinkCardProps) {
  const dexConfig = DEX_CONFIGS[widget.dex] ?? { name: widget.dex, color: '#333', getSwapUrl: () => '#' };

  const swapUrl =
    widget.url ||
    (widget.tokenAddress ? dexConfig.getSwapUrl(widget.tokenAddress) : '#');

  return (
    <WidgetCard widget={widget} username={username}>
      <div className="w-full h-full flex items-center justify-center p-4 rounded-[24px]">
        <a
          href={swapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-5 py-3 rounded-xl text-white font-bold text-sm hover:opacity-90 transition-opacity"
          style={{ backgroundColor: dexConfig.color }}
        >
          Buy on {dexConfig.name}
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path d="M7 17L17 7M17 7H7M17 7V17" />
          </svg>
        </a>
      </div>
    </WidgetCard>
  );
}
