'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { v4 as uuidv4 } from 'uuid';
import { toast } from 'sonner';
import { api } from '@/lib/api';
import { useProfileStore } from '@/stores/profile-store';
import { useUIStore } from '@/stores/ui-store';
import { useAuth } from '@/hooks/use-auth';
import { DEX_CONFIGS } from '@/constants';
import type { Widget, Chain, DexPlatform } from '@/types/profile';
import type { AddWidgetResponse } from '@/types/api';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface AddWidgetPanelProps {
  username: string;
}

type CryptoDialogType = 'tokenPrice' | 'contractAddress' | 'dexLink' | null;

export function AddWidgetPanel({ username }: AddWidgetPanelProps) {
  const addWidget = useProfileStore((s) => s.addWidget);
  const theme = useProfileStore((s) => s.theme);
  const setTheme = useProfileStore((s) => s.setTheme);
  const isSameUser = useUIStore((s) => s.isSameUser);
  const { logout } = useAuth();

  const [isUrlOpen, setIsUrlOpen] = useState(false);
  const [url, setUrl] = useState('');
  const [isCryptoMenuOpen, setIsCryptoMenuOpen] = useState(false);
  const [cryptoDialog, setCryptoDialog] = useState<CryptoDialogType>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  // Crypto form state
  const [tokenId, setTokenId] = useState('');
  const [contractAddr, setContractAddr] = useState('');
  const [chain, setChain] = useState('');
  const [address, setAddress] = useState('');
  const [dex, setDex] = useState('uniswap');
  const [tokenAddress, setTokenAddress] = useState('');

  if (!isSameUser) return null;

  const postWidget = async (data: Record<string, unknown>) => {
    const res = await api.post<AddWidgetResponse>(
      `/profile/${username}`,
      data
    );
    addWidget(res.data.addedObject as Widget);
  };

  const addNote = async () => {
    await postWidget({
      id: uuidv4(),
      type: 'text',
      content: '',
      width: 1,
      height: 1,
    });
  };

  const addImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (ev) => {
      await postWidget({
        type: 'image',
        id: uuidv4(),
        imgUrl: ev.target?.result,
        width: 5,
        height: 5,
      });
    };
    reader.readAsDataURL(file);
  };

  const addTitle = async () => {
    await postWidget({
      id: uuidv4(),
      type: 'title',
      content: '',
    });
  };

  const handleLink = async (text: string) => {
    try {
      const urlObj = new URL(text);
      const { hostname } = urlObj;
      const path = urlObj.pathname.split('/').filter(Boolean);
      const userName = path[path.length - 1] || '';
      const baseUrl = hostname.split('.')[0];

      await postWidget({
        id: uuidv4(),
        type: 'links',
        userName,
        link: text,
        logo: '',
        hostname,
        baseUrl,
        width: 1,
        height: 1,
      });
      toast.success('Link added successfully.');
    } catch {
      toast.error('Invalid URL');
    }
    setUrl('');
    setIsUrlOpen(false);
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text.includes('http')) handleLink(text);
    } catch {
      // Clipboard access denied
    }
  };

  const handleAddTokenPrice = async () => {
    if (!tokenId) return;
    await postWidget({
      id: uuidv4(),
      type: 'tokenPrice',
      tokenId,
      contractAddress: contractAddr,
      chain,
      width: 1,
      height: 1,
    });
    setCryptoDialog(null);
    setTokenId('');
    setContractAddr('');
    setChain('');
  };

  const handleAddContractAddress = async () => {
    if (!address) return;
    await postWidget({
      id: uuidv4(),
      type: 'contractAddress',
      address,
      chain: (chain || 'ethereum') as Chain,
      width: 2,
      height: 2,
    });
    setCryptoDialog(null);
    setAddress('');
    setChain('');
  };

  const handleAddDexLink = async () => {
    if (!tokenAddress) return;
    const dexConfig = DEX_CONFIGS[dex as DexPlatform];
    const swapUrl = dexConfig ? dexConfig.getSwapUrl(tokenAddress) : '';
    await postWidget({
      id: uuidv4(),
      type: 'dexLink',
      dex,
      tokenAddress,
      chain,
      url: swapUrl,
      width: 2,
      height: 2,
    });
    setCryptoDialog(null);
    setTokenAddress('');
    setDex('uniswap');
    setChain('');
  };

  const toggleTheme = async () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    try {
      await api.put(`/profile/theme/${username}`, { theme: newTheme });
    } catch {
      // Non-critical
    }
  };

  const copyUrl = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Link copied to clipboard');
  };

  return (
    <>
      <div className="fixed bottom-10 backdrop-blur-lg bg-white/50 dark:bg-[#1a1a1a]/80 dark:text-white left-1/2 -translate-x-1/2 p-3 rounded-2xl flex items-center shadow-xl z-[10000]">
        {/* Share button (desktop) */}
        <div className="h-[33px] hidden xl:flex rounded-md w-[127px] bg-green-500 text-white items-center justify-center">
          <button onClick={copyUrl} className="text-[0.87rem] font-bold w-full">
            Share my Bento
          </button>
        </div>
        <div className="mx-4 w-[2px] h-4 bg-gray-300 hidden xl:block" />

        {/* Widget buttons */}
        <div className="h-8 flex gap-3 xl:gap-1">
          {/* Link */}
          <div className="w-8 h-8 flex items-center justify-center cursor-pointer relative">
            <div
              onClick={() => setIsUrlOpen(!isUrlOpen)}
              className="w-6 h-6 rounded-md flex items-center justify-center border hover:shadow-xl"
            >
              <Image src="/link.svg" alt="link" width={24} height={24} className="rounded-md object-cover" />
            </div>
            {isUrlOpen && (
              <div className="h-10 w-64 bg-white dark:bg-[#2a2a2a] border dark:border-gray-700 absolute bottom-12 shadow-lg rounded-lg -left-16 cursor-text">
                <div className="h-full w-full flex gap-2 items-center px-1 group">
                  <input
                    type="text"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleLink(url)}
                    placeholder="Enter link"
                    className="w-full h-full bg-transparent px-1 py-1 text-black dark:text-white focus:outline-none"
                    autoFocus
                  />
                  {url.length > 0 ? (
                    <button
                      onClick={() => handleLink(url)}
                      className="bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600 transition-colors h-fit text-[14px]"
                    >
                      Add
                    </button>
                  ) : (
                    <button
                      onClick={handlePaste}
                      className="bg-[#fafafa] shadow-sm border group-hover:opacity-100 opacity-0 text-black px-3 py-1 rounded-lg hover:bg-[#f7f7f7] transition-colors h-fit text-[14px]"
                    >
                      Paste
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Image */}
          <div className="w-8 h-8 flex items-center justify-center cursor-pointer relative">
            <div
              onClick={() => imageInputRef.current?.click()}
              className="cursor-pointer rounded-md flex items-center justify-center border hover:shadow-xl"
            >
              <Image src="/image.png" alt="image" width={24} height={24} className="rounded-md object-cover w-6 h-6" />
            </div>
            <input
              ref={imageInputRef}
              type="file"
              accept="image/*"
              onChange={addImage}
              className="hidden"
            />
          </div>

          {/* Text */}
          <div
            onClick={addNote}
            className="w-8 h-8 flex items-center justify-center cursor-pointer"
          >
            <div className="rounded-md flex items-center justify-center border hover:shadow-xl">
              <Image src="/text.png" alt="text" width={24} height={24} className="rounded-md object-cover w-6 h-6" />
            </div>
          </div>

          {/* Title */}
          <div
            onClick={addTitle}
            className="w-8 h-8 flex items-center justify-center cursor-pointer"
          >
            <div className="rounded-md flex items-center justify-center border hover:shadow-xl">
              <Image src="/title.svg" alt="title" width={24} height={24} className="object-cover rounded-md w-6 h-6" />
            </div>
          </div>

          {/* Crypto menu */}
          <div className="w-8 h-8 flex items-center justify-center cursor-pointer relative">
            <div
              onClick={() => setIsCryptoMenuOpen(!isCryptoMenuOpen)}
              className="w-6 h-6 rounded-md flex items-center justify-center border hover:shadow-xl text-xs font-bold"
            >
              &#8383;
            </div>
            {isCryptoMenuOpen && (
              <div className="absolute bottom-12 -left-16 w-56 bg-white dark:bg-[#2a2a2a] border dark:border-gray-700 shadow-lg rounded-lg p-2 flex flex-col gap-1 z-20">
                <button
                  onClick={() => {
                    setCryptoDialog('tokenPrice');
                    setIsCryptoMenuOpen(false);
                  }}
                  className="text-left px-3 py-2 text-sm rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-white"
                >
                  Token Price
                </button>
                <button
                  onClick={() => {
                    setCryptoDialog('contractAddress');
                    setIsCryptoMenuOpen(false);
                  }}
                  className="text-left px-3 py-2 text-sm rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-white"
                >
                  Contract Address
                </button>
                <button
                  onClick={() => {
                    setCryptoDialog('dexLink');
                    setIsCryptoMenuOpen(false);
                  }}
                  className="text-left px-3 py-2 text-sm rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-white"
                >
                  DEX Buy Button
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="mx-4 w-[2px] h-4 bg-gray-300 hidden xl:block" />

        {/* Theme toggle */}
        <div className="px-[10px] rounded h-[33px] flex items-center justify-center">
          <button
            onClick={toggleTheme}
            className="flex items-center justify-center rounded-md w-6 h-6"
          >
            {theme === 'dark' ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="5" />
                <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>
        </div>

        <div className="mx-4 w-[2px] h-4 bg-gray-300 hidden xl:block" />

        {/* Logout */}
        <div className="px-[10px] rounded h-[33px] flex items-center justify-center">
          <button
            onClick={logout}
            className="flex items-center justify-center rounded-md"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M16 13V11H8V8L4 12L8 16V13H16ZM20 3H10C8.9 3 8 3.9 8 5V7H10V5H20V19H10V17H8V19C8 20.1 8.9 21 10 21H20C21.1 21 22 20.1 22 19V5C22 3.9 21.1 3 20 3Z"
                fill="currentColor"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Token Price Dialog */}
      <Dialog open={cryptoDialog === 'tokenPrice'} onOpenChange={() => setCryptoDialog(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Token Price Widget</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <div>
              <Label htmlFor="tokenId">CoinGecko Token ID</Label>
              <Input
                id="tokenId"
                value={tokenId}
                onChange={(e) => setTokenId(e.target.value)}
                placeholder="e.g., bitcoin, ethereum"
              />
            </div>
            <div>
              <Label htmlFor="contractAddr">Contract Address (optional)</Label>
              <Input
                id="contractAddr"
                value={contractAddr}
                onChange={(e) => setContractAddr(e.target.value)}
                placeholder="For DexScreener fallback"
              />
            </div>
            <div>
              <Label htmlFor="chain">Chain (optional)</Label>
              <Input
                id="chain"
                value={chain}
                onChange={(e) => setChain(e.target.value)}
                placeholder="e.g., ethereum, solana"
              />
            </div>
            <Button onClick={handleAddTokenPrice} disabled={!tokenId} className="w-full">
              Add Token Price
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Contract Address Dialog */}
      <Dialog open={cryptoDialog === 'contractAddress'} onOpenChange={() => setCryptoDialog(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Contract Address Widget</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <div>
              <Label htmlFor="address">Contract Address</Label>
              <Input
                id="address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="0x..."
              />
            </div>
            <div>
              <Label htmlFor="addrChain">Chain</Label>
              <Input
                id="addrChain"
                value={chain}
                onChange={(e) => setChain(e.target.value)}
                placeholder="ethereum, solana, base, arbitrum, bsc, polygon"
              />
            </div>
            <Button onClick={handleAddContractAddress} disabled={!address} className="w-full">
              Add Contract Address
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* DEX Link Dialog */}
      <Dialog open={cryptoDialog === 'dexLink'} onOpenChange={() => setCryptoDialog(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add DEX Buy Button</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <div>
              <Label htmlFor="dex">DEX Platform</Label>
              <Input
                id="dex"
                value={dex}
                onChange={(e) => setDex(e.target.value)}
                placeholder="uniswap, jupiter, pancakeswap, raydium"
              />
            </div>
            <div>
              <Label htmlFor="tokenAddr">Token Address</Label>
              <Input
                id="tokenAddr"
                value={tokenAddress}
                onChange={(e) => setTokenAddress(e.target.value)}
                placeholder="Token contract address"
              />
            </div>
            <div>
              <Label htmlFor="dexChain">Chain</Label>
              <Input
                id="dexChain"
                value={chain}
                onChange={(e) => setChain(e.target.value)}
                placeholder="ethereum, solana, bsc"
              />
            </div>
            <Button onClick={handleAddDexLink} disabled={!tokenAddress} className="w-full">
              Add DEX Button
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
