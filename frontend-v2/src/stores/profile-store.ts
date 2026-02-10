import { create } from 'zustand';
import type {
  Widget,
  SocialLinkConfig,
  SocialLinkId,
  Theme,
} from '@/types/profile';
import { DEFAULT_SOCIAL_LINKS } from '@/constants';

interface ProfileState {
  socialLinks: Record<SocialLinkId, SocialLinkConfig>;
  widgets: Widget[];
  name: string;
  bio: string;
  avatar: string | null;
  theme: Theme;
}

interface ProfileActions {
  setWidgets: (widgets: Widget[]) => void;
  addWidget: (widget: Widget) => void;
  removeWidget: (id: string) => void;
  updateWidget: (id: string, data: Partial<Widget>) => void;
  reorderWidgets: (widgets: Widget[]) => void;
  updateSocialLink: (
    id: SocialLinkId,
    data: Partial<SocialLinkConfig>
  ) => void;
  setName: (name: string) => void;
  setBio: (bio: string) => void;
  setAvatar: (avatar: string | null) => void;
  setTheme: (theme: Theme) => void;
  setProfile: (data: {
    name: string;
    bio: string;
    avatar: string | null;
    theme: Theme;
    widgets: Widget[];
  }) => void;
  reset: () => void;
}

const initialState: ProfileState = {
  socialLinks: DEFAULT_SOCIAL_LINKS,
  widgets: [],
  name: '',
  bio: '',
  avatar: null,
  theme: 'light',
};

export const useProfileStore = create<ProfileState & ProfileActions>(
  (set) => ({
    ...initialState,

    setWidgets: (widgets) => set({ widgets }),

    addWidget: (widget) =>
      set((state) => ({ widgets: [...state.widgets, widget] })),

    removeWidget: (id) =>
      set((state) => ({
        widgets: state.widgets.filter((w) => w.id !== id),
      })),

    updateWidget: (id, data) =>
      set((state) => ({
        widgets: state.widgets.map((w) =>
          w.id === id ? ({ ...w, ...data } as Widget) : w
        ),
      })),

    reorderWidgets: (widgets) => set({ widgets }),

    updateSocialLink: (id, data) =>
      set((state) => ({
        socialLinks: {
          ...state.socialLinks,
          [id]: { ...state.socialLinks[id], ...data },
        },
      })),

    setName: (name) => set({ name }),
    setBio: (bio) => set({ bio }),
    setAvatar: (avatar) => set({ avatar }),
    setTheme: (theme) => set({ theme }),

    setProfile: ({ name, bio, avatar, theme, widgets }) =>
      set({ name, bio, avatar, theme, widgets }),

    reset: () => set(initialState),
  })
);
