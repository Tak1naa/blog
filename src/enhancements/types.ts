import type { I18nOptions } from "./i18n";

export type PlaybackOrder = "list" | "loop" | "single" | "random";
export type BackgroundMode = "wallpaper" | "video";

export interface LocalTrack {
  id: string;
  source: "local";
  title: string;
  artists: string[];
  url: string;
  cover?: string;
  lyric?: string;
}

export interface NeteaseTrack {
  id: string;
  source: "netease";
  neteaseId: string;
  title: string;
  artists: string[];
  album?: string;
  cover?: string;
}

export type Track = LocalTrack | NeteaseTrack;

export interface AnimeQuote {
  text: string;
  ja?: string;
  originalSource?: string;
  work: string;
  character: string;
  source: string;
}

export interface WallpaperItem {
  src: string;
  alt: string;
}

export interface VideoSource {
  src: string;
  type: string;
}

export interface CompanionVideoSources {
  stretch?: string;
  think?: string;
  look?: string;
  wave?: string;
  doze?: string;
  pout?: string;
  surprised?: string;
}

export interface LocalizedText {
  en: string;
  "zh-CN": string;
}

export interface ProjectMetric {
  value: string;
  label: LocalizedText;
}

export interface ProjectItem {
  id: string;
  featured: boolean;
  year?: number;
  status?: string;
  tags: string[];
  url: string;
  metrics?: ProjectMetric[];
  title: LocalizedText;
  summary: LocalizedText;
  cta: LocalizedText;
}

export interface ProjectsCatalog {
  profile?: {
    github?: string;
    blogRepo?: string;
  };
  items: ProjectItem[];
}

export interface GiscusConfig {
  enabled: boolean;
  repo: string;
  repoId: string;
  category: string;
  categoryId: string;
  mapping: string;
  strict: string;
  reactionsEnabled: string;
  emitMetadata: string;
  inputPosition: "top" | "bottom";
}

export interface ExperienceConfig {
  version: number;
  site: {
    homePath: string;
    title: string;
    subtitle: AnimeQuote[];
  };
  background: {
    defaultMode: BackgroundMode;
    intervalMs: number;
    transitionMs: number;
    overlayOpacity: number;
    lightWallpapers?: WallpaperItem[];
    wallpapers: WallpaperItem[];
    video: {
      enabled: boolean;
      sources: VideoSource[];
      poster: string;
      timeoutMs: number;
    };
  };
  music: {
    enabled: boolean;
    apiBase: string;
    initialVolume: number;
    order: PlaybackOrder;
    localTracks: LocalTrack[];
  };
  live2d: {
    enabled: boolean;
    defaultEnabled: boolean;
    modelPaths: string[];
    welcomeMessages: string[];
    idleMessages: string[];
    videos?: CompanionVideoSources;
  };
  effects: {
    enabled: boolean;
    typewriter: boolean;
    sakura: boolean;
    maxParticles: number;
  };
  mobile: {
    breakpoint: number;
    live2d: boolean;
    video: boolean;
    carousel: boolean;
  };
  projects?: ProjectsCatalog;
  giscus?: GiscusConfig;
  /** Optional: added by the build when locale packs exist in source/_data/locales. */
  i18n?: I18nOptions;
}

export interface UserSettings {
  schema: 1;
  backgroundMode: BackgroundMode;
  carousel: boolean;
  video: boolean;
  overlayOpacity: number;
  effects: boolean;
  live2d: boolean;
  minimal?: boolean;
}

declare global {
  interface Window {
    __fireflyEnhancements?: BlogExperience;
  }
}

export interface BlogExperience {
  destroy(): void;
  refreshPage(): void;
}
