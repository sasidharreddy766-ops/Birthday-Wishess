export interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  stopVideo: () => void;
  setVolume: (vol: number) => void;
  getVolume: () => number;
  destroy: () => void;
}

interface YTGlobal {
  Player: new (
    elementId: string | HTMLElement,
    options: {
      height?: string | number;
      width?: string | number;
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayerInstance }) => void;
        onError?: (event: { data: number }) => void;
        onStateChange?: (event: { data: number; target: YTPlayerInstance }) => void;
      };
    }
  ) => YTPlayerInstance;
}

let apiPromise: Promise<YTGlobal> | null = null;

/**
 * Loads the official YouTube IFrame Player API script once and resolves
 * with `window.YT` when ready.
 */
export function loadYouTubeIframeApi(): Promise<YTGlobal> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("YouTube API requires a browser."));
  }

  const win = window as unknown as {
    YT?: YTGlobal;
    onYouTubeIframeAPIReady?: () => void;
  };

  if (win.YT && typeof win.YT.Player === "function") {
    return Promise.resolve(win.YT);
  }

  if (apiPromise) return apiPromise;

  apiPromise = new Promise<YTGlobal>((resolve, reject) => {
    const existing = document.querySelector(
      'script[src="https://www.youtube.com/iframe_api"]'
    );
    const prevCallback = win.onYouTubeIframeAPIReady;

    win.onYouTubeIframeAPIReady = () => {
      prevCallback?.();
      if (win.YT) {
        resolve(win.YT);
      } else {
        reject(new Error("YouTube API initialized without YT.Player"));
      }
    };

    if (!existing) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      tag.async = true;
      tag.onerror = () => {
        apiPromise = null;
        reject(new Error("Could not load YouTube IFrame Player API."));
      };
      document.head.appendChild(tag);
    }
  });

  return apiPromise;
}
