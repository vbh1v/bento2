import type { Profile, Widget } from './profile';

export interface ProfileResponse {
  profile: Profile;
  isSameUser: boolean;
}

export interface AddWidgetResponse {
  message: string;
  addedObject: Widget;
}

export interface LoginResponse {
  token: string;
  username: string;
}

export interface SignupResponse {
  message: string;
  token: string;
  username: string;
}

export interface TokenDataResponse {
  name: string;
  symbol: string;
  price: number;
  change24h: number;
  marketCap: number;
  image: string;
}

export interface ApiError {
  message: string;
}
