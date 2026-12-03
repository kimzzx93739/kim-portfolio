export interface Video {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  video: string;
}

export const videos: Video[] = [
  {
    id: "video-01",
    title: "糖葫芦爆款视频",
    description: "抖音 155.8 万人使用的视频模板。",
    thumbnail: "/assets/videos/video-01-thumb.jpg",
    video: "/assets/videos/video-01.mp4",
  },
  {
    id: "video-02",
    title: "小红书运营作品",
    description: "半年完成 3000+ 私域运营实践。",
    thumbnail: "/assets/videos/video-02-thumb.jpg",
    video: "/assets/videos/video-02.mp4",
  },
  {
    id: "video-03",
    title: "创意视频剪辑",
    description: "记录创意表达与视频剪辑能力。",
    thumbnail: "/assets/videos/video-03-thumb.jpg",
    video: "/assets/videos/video-03.mp4",
  },
];
