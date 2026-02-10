export type WidgetType =
  | 'socialLink'
  | 'text'
  | 'image'
  | 'title'
  | 'links'
  | 'tokenPrice'
  | 'contractAddress'
  | 'dexLink';

export type WidgetSize = 1 | 2 | 3 | 4 | 5;

export type Theme = 'light' | 'dark';

export type Chain =
  | 'ethereum'
  | 'solana'
  | 'base'
  | 'arbitrum'
  | 'bsc'
  | 'polygon';

export type DexPlatform = 'uniswap' | 'jupiter' | 'pancakeswap' | 'raydium';

export type SocialLinkId =
  | 'x'
  | 'docs'
  | 'github'
  | 'officialsite'
  | 'blog'
  | 'token'
  | 'brandkit';

export interface BaseWidget {
  id: string;
  _id?: string;
  type: WidgetType;
  width: WidgetSize;
  height: WidgetSize;
}

export interface SocialLinkWidget extends BaseWidget {
  type: 'socialLink';
  baseUrl: string;
  userName: string;
  isFullUrl: boolean;
  logo: string;
  bgColor: string;
}

export interface TextWidget extends BaseWidget {
  type: 'text';
  content: string | null;
}

export interface ImageWidget extends BaseWidget {
  type: 'image';
  imgUrl: string | null;
}

export interface TitleWidget extends BaseWidget {
  type: 'title';
  content: string;
}

export interface LinksWidget extends BaseWidget {
  type: 'links';
  userName: string;
  link: string;
  logo: string;
  hostname: string;
  baseUrl: string;
}

export interface TokenPriceWidget extends BaseWidget {
  type: 'tokenPrice';
  tokenId: string;
  contractAddress: string;
  chain: string;
}

export interface ContractAddressWidget extends BaseWidget {
  type: 'contractAddress';
  address: string;
  chain: Chain;
}

export interface DexLinkWidget extends BaseWidget {
  type: 'dexLink';
  dex: DexPlatform;
  tokenAddress: string;
  chain: string;
  url: string;
}

export type Widget =
  | SocialLinkWidget
  | TextWidget
  | ImageWidget
  | TitleWidget
  | LinksWidget
  | TokenPriceWidget
  | ContractAddressWidget
  | DexLinkWidget;

export interface SocialLinkConfig {
  id: SocialLinkId;
  type: 'socialLink';
  baseUrl: string;
  userName: string;
  isFullUrl: boolean;
  logo: string;
  bgColor: string;
  isAdded: boolean;
}

export interface Profile {
  _id: string;
  username: string;
  displayName: string;
  bio: string;
  avatar: string | null;
  theme: Theme;
  profiles: Widget[];
}

export interface ChainConfig {
  name: string;
  symbol: string;
  explorerUrl: string;
  color: string;
}

export interface DexConfig {
  name: string;
  color: string;
  getSwapUrl: (tokenAddress: string) => string;
}
