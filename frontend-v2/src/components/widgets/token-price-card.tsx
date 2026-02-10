'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { WidgetCard } from './widget-card';
import type { TokenPriceWidget } from '@/types/profile';
import type { TokenDataResponse } from '@/types/api';

interface TokenPriceCardProps {
  widget: TokenPriceWidget;
  username: string;
}

export function TokenPriceCard({ widget, username }: TokenPriceCardProps) {
  const [tokenData, setTokenData] = useState<TokenDataResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!widget.tokenId) return;

    const fetchToken = async () => {
      try {
        const params: Record<string, string> = {};
        if (widget.contractAddress) params.contractAddress = widget.contractAddress;
        if (widget.chain) params.chain = widget.chain;

        const res = await api.get<TokenDataResponse>(
          `/api/token/${widget.tokenId}`,
          { params }
        );
        setTokenData(res.data);
      } catch {
        // Token not found
      } finally {
        setLoading(false);
      }
    };

    fetchToken();
  }, [widget.tokenId, widget.contractAddress, widget.chain]);

  const isPositive = (tokenData?.change24h ?? 0) >= 0;

  return (
    <WidgetCard widget={widget} username={username}>
      <div className="w-full h-full flex flex-col justify-center items-center p-4 dark:text-white rounded-[24px]">
        {loading ? (
          <div className="animate-pulse flex flex-col items-center gap-2 w-full">
            <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-full" />
            <div className="w-20 h-4 bg-gray-200 dark:bg-gray-700 rounded" />
            <div className="w-16 h-6 bg-gray-200 dark:bg-gray-700 rounded" />
          </div>
        ) : tokenData ? (
          <>
            <div className="flex items-center gap-2 mb-1">
              {tokenData.image && (
                <img
                  src={tokenData.image}
                  alt={tokenData.name}
                  className="w-6 h-6 rounded-full"
                />
              )}
              <span className="font-bold text-sm">{tokenData.symbol}</span>
            </div>
            <div className="text-lg font-bold">
              $
              {tokenData.price < 0.01
                ? tokenData.price.toFixed(6)
                : tokenData.price.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
            </div>
            <div
              className={`text-xs font-semibold ${
                isPositive ? 'text-green-500' : 'text-red-500'
              }`}
            >
              {isPositive ? '+' : ''}
              {tokenData.change24h?.toFixed(2)}%
            </div>
            {widget.width >= 3 && tokenData.marketCap > 0 && (
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                MCap: ${(tokenData.marketCap / 1e6).toFixed(1)}M
              </div>
            )}
          </>
        ) : (
          <span className="text-sm text-gray-400">Token not found</span>
        )}
      </div>
    </WidgetCard>
  );
}
