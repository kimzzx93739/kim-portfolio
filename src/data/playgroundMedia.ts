import { getHTMLPages, getImages, getVideos } from "./assetManifest";

export interface PlaygroundMedia {
  images: string[];
  videos: string[];
  pages: string[];
}

interface MediaSourceItem {
  assetDir?: string;
  demoUrl?: string;
  mediaMode?: "default" | "web-only";
  gameGallery?: boolean;
}

export function getPlaygroundMedia(item: MediaSourceItem | null | undefined): PlaygroundMedia {
  if (!item) {
    return { images: [], videos: [], pages: [] };
  }

  // 使用内置游戏选择器时，媒体完全交给 HtmlGameGallery 管理，避免重复渲染目录下其它文件
  if (item.gameGallery) {
    return { images: [], videos: [], pages: [] };
  }

  const images = item.assetDir ? getImages(item.assetDir) : [];
  const videos = item.assetDir ? getVideos(item.assetDir) : [];
  const localPages = item.assetDir ? getHTMLPages(item.assetDir) : [];
  const pages = item.demoUrl ? [item.demoUrl] : localPages;

  if (item.mediaMode === "web-only") {
    return {
      images: [],
      videos: [],
      pages,
    };
  }

  return {
    images,
    videos,
    pages,
  };
}
