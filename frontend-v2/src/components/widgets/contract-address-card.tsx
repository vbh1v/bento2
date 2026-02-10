'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { CHAIN_CONFIGS } from '@/constants';
import { WidgetCard } from './widget-card';
import type { ContractAddressWidget } from '@/types/profile';

interface ContractAddressCardProps {
  widget: ContractAddressWidget;
  username: string;
}

function truncateAddress(addr: string) {
  if (!addr) return '';
  return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
}

export function ContractAddressCard({
  widget,
  username,
}: ContractAddressCardProps) {
  const [copied, setCopied] = useState(false);
  const chainConfig = CHAIN_CONFIGS[widget.chain] ?? { name: widget.chain, color: '#666', explorerUrl: '' };

  const copyAddress = () => {
    navigator.clipboard.writeText(widget.address);
    setCopied(true);
    toast.success('Address copied!');
    setTimeout(() => setCopied(false), 2000);
  };

  const explorerUrl = chainConfig.explorerUrl
    ? `${chainConfig.explorerUrl}${widget.address}`
    : null;

  return (
    <WidgetCard widget={widget} username={username}>
      <div className="w-full h-full flex flex-col justify-center items-center p-4 gap-2 dark:text-white rounded-[24px]">
        <div
          className="px-3 py-1 rounded-full text-white text-xs font-bold"
          style={{ backgroundColor: chainConfig.color }}
        >
          {chainConfig.name}
        </div>
        <button
          onClick={copyAddress}
          className="font-mono text-sm hover:opacity-70 transition-opacity flex items-center gap-1"
        >
          {truncateAddress(widget.address)}
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </svg>
          {copied && (
            <span className="text-green-500 text-xs ml-1">Copied!</span>
          )}
        </button>
        {explorerUrl && (
          <a
            href={explorerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-blue-500 hover:underline"
          >
            View on Explorer &rarr;
          </a>
        )}
      </div>
    </WidgetCard>
  );
}
