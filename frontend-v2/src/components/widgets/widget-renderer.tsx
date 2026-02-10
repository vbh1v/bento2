'use client';

import type { Widget } from '@/types/profile';
import { SocialLinkCard } from './social-link-card';
import { TextCard } from './text-card';
import { ImageCard } from './image-card';
import { TitleCard } from './title-card';
import { OtherLinkCard } from './other-link-card';
import { TokenPriceCard } from './token-price-card';
import { ContractAddressCard } from './contract-address-card';
import { DexLinkCard } from './dex-link-card';

interface WidgetRendererProps {
  widget: Widget;
  username: string;
}

export function WidgetRenderer({ widget, username }: WidgetRendererProps) {
  switch (widget.type) {
    case 'socialLink':
      return <SocialLinkCard widget={widget} username={username} />;
    case 'text':
      return <TextCard widget={widget} username={username} />;
    case 'image':
      return <ImageCard widget={widget} username={username} />;
    case 'title':
      return <TitleCard widget={widget} username={username} />;
    case 'links':
      return <OtherLinkCard widget={widget} username={username} />;
    case 'tokenPrice':
      return <TokenPriceCard widget={widget} username={username} />;
    case 'contractAddress':
      return <ContractAddressCard widget={widget} username={username} />;
    case 'dexLink':
      return <DexLinkCard widget={widget} username={username} />;
    default:
      return null;
  }
}
