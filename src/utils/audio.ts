/** Plays a YouTube link or a direct audio file from the music button. */

export function youtubeVideoId(url: string): string | null {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, '');
    if (host === 'youtu.be') {
      return parsed.pathname.split('/').filter(Boolean)[0] ?? null;
    }
    if (
      host === 'youtube.com' ||
      host === 'm.youtube.com' ||
      host === 'music.youtube.com' ||
      host === 'youtube-nocookie.com'
    ) {
      if (parsed.pathname.startsWith('/embed/') || parsed.pathname.startsWith('/shorts/')) {
        return parsed.pathname.split('/').filter(Boolean)[1] ?? null;
      }
      return parsed.searchParams.get('v');
    }
  } catch {
    return null;
  }
  return null;
}

interface YtPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  setVolume: (volume: number) => void;
  destroy: () => void;
  getIframe?: () => HTMLIFrameElement;
}

interface YtPlayerEvent {
  data: number;
  target: YtPlayer;
}

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: HTMLElement,
        options: {
          videoId?: string;
          width?: number;
          height?: number;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: (event: { target: YtPlayer }) => void;
            onError?: (event: YtPlayerEvent) => void;
            onStateChange?: (event: YtPlayerEvent) => void;
          };
        },
      ) => YtPlayer;
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

type MusicListener = (playing: boolean, error: string | null) => void;

function loadYoutubeApi(): Promise<void> {
  if (window.YT?.Player) return Promise.resolve();
  return new Promise((resolve) => {
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previous?.();
      resolve();
    };
    if (!document.querySelector('script[data-wedding-yt-api]')) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.dataset.weddingYtApi = 'true';
      document.head.appendChild(script);
    }
  });
}

function youtubeError(code: number): string {
  if (code === 101 || code === 150) {
    return 'This YouTube video does not allow playback on other sites.';
  }
  if (code === 153) {
    return 'YouTube blocked the player. Try the video link again.';
  }
  return 'YouTube could not play this link.';
}

class WeddingMusic {
  private url = '';
  private videoId = '';
  private playing = false;
  /** What the last click asked for. YouTube state updates must not undo it. */
  private desiredPlay = false;
  private ready = false;
  private nextNudgeAt = 0;
  private error: string | null = null;
  private audio: HTMLAudioElement | null = null;
  private host: HTMLDivElement | null = null;
  private player: YtPlayer | null = null;
  private mountToken = 0;
  private listeners = new Set<MusicListener>();
  private gestureUnlock: ((event: Event) => void) | null = null;

  subscribe(listener: MusicListener): () => void {
    this.listeners.add(listener);
    listener(this.playing, this.error);
    return () => this.listeners.delete(listener);
  }

  private emit() {
    for (const listener of this.listeners) listener(this.playing, this.error);
  }

  /** Load the YouTube player early so the music button can start it. */
  prepare(url: string) {
    const next = url.trim();
    const id = youtubeVideoId(next);
    if (!id) {
      if (this.player || this.host || this.videoId) this.destroyPlayer();
      this.url = next;
      this.videoId = '';
      return;
    }
    this.url = next;
    if (id === this.videoId && (this.player || this.host)) return;
    this.audio?.pause();
    this.destroyPlayer();
    this.videoId = id;
    void this.mountPlayer(id);
  }

  /** Begin playback as soon as the page opens. */
  startOnVisit(url: string) {
    const next = url.trim();
    if (!next) return;
    if (!(this.desiredPlay && this.url === next)) this.prepare(next);
    if (!this.url) return;
    this.desiredPlay = true;
    this.error = null;
    if (this.isAudible()) {
      this.playing = true;
      this.emit();
      return;
    }
    if (this.videoId) this.startYoutube();
    else void this.playFile(false);
    this.listenForGesture();
  }

  private isAudible(): boolean {
    if (this.audio && !this.videoId) return !this.audio.paused && !this.audio.ended;
    return this.playing;
  }

  private clearGestureUnlock() {
    if (!this.gestureUnlock) return;
    window.removeEventListener('pointerdown', this.gestureUnlock, true);
    window.removeEventListener('keydown', this.gestureUnlock, true);
    this.gestureUnlock = null;
  }

  /** Browsers can block sound until the first tap. Resume on that gesture. */
  private listenForGesture() {
    if (this.gestureUnlock || this.isAudible()) return;
    const resume = (event: Event) => {
      const target = event.target;
      if (target instanceof Element && target.closest('[data-music-toggle]')) return;
      this.clearGestureUnlock();
      if (!this.desiredPlay || this.isAudible()) return;
      if (this.videoId) this.startYoutube();
      else void this.playFile(false);
    };
    this.gestureUnlock = resume;
    window.addEventListener('pointerdown', resume, true);
    window.addEventListener('keydown', resume, true);
  }

  private destroyPlayer() {
    this.mountToken += 1;
    this.clearGestureUnlock();
    this.ready = false;
    this.desiredPlay = false;
    this.playing = false;
    try {
      this.player?.destroy();
    } catch {
      // The iframe may already be gone.
    }
    this.player = null;
    this.host?.remove();
    this.host = null;
  }

  private async mountPlayer(id: string) {
    const token = ++this.mountToken;
    await loadYoutubeApi();
    if (token !== this.mountToken || !window.YT?.Player) return;

    const host = document.createElement('div');
    // A fully hidden player is treated as silent. Keep it in view, invisible.
    host.style.cssText =
      'position:fixed;width:200px;height:113px;left:0;bottom:0;opacity:0.02;pointer-events:none;z-index:1;';
    const slot = document.createElement('div');
    host.appendChild(slot);
    document.body.appendChild(host);
    this.host = host;

    this.player = new window.YT.Player(slot, {
      videoId: id,
      width: 200,
      height: 113,
      playerVars: {
        enablejsapi: 1,
        origin: window.location.origin,
        widget_referrer: window.location.href,
        rel: 0,
        autoplay: 1,
        playsinline: 1,
        loop: 1,
        playlist: id,
        modestbranding: 1,
      },
      events: {
        onReady: (event) => {
          if (token !== this.mountToken) return;
          this.player = event.target;
          this.ready = true;
          const iframe = event.target.getIframe?.();
          if (iframe) {
            iframe.title = 'Wedding music';
            iframe.referrerPolicy = 'strict-origin-when-cross-origin';
            iframe.allow = 'autoplay; encrypted-media; picture-in-picture';
          }
          if (this.desiredPlay) this.startYoutube();
          else this.player.pauseVideo();
        },
        onError: (event) => {
          if (token !== this.mountToken) return;
          this.desiredPlay = false;
          this.playing = false;
          this.error = youtubeError(event.data);
          this.emit();
        },
        onStateChange: (event) => {
          if (token !== this.mountToken) return;
          const state = event.data;
          if (!this.desiredPlay) {
            if (state === 1 || state === 3) this.stopYoutube();
            if (this.playing) {
              this.playing = false;
              this.emit();
            }
            return;
          }
          if ((state === 0 || state === 2 || state === 5) && Date.now() >= this.nextNudgeAt) {
            this.nextNudgeAt = Date.now() + 800;
            this.startYoutube();
          }
          if (state === 1) {
            this.player?.unMute();
            this.player?.setVolume(100);
            this.clearGestureUnlock();
            if (!this.playing || this.error) {
              this.playing = true;
              this.error = null;
              this.emit();
            }
          }
        },
      },
    });
  }

  private startYoutube() {
    if (!this.player || !this.ready) return;
    this.error = null;
    this.player.unMute();
    this.player.setVolume(100);
    this.player.playVideo();
  }

  private stopYoutube() {
    if (!this.player || !this.ready) return;
    this.player.mute();
    this.player.pauseVideo();
  }

  private fileUrl(): string {
    try {
      return new URL(this.url, window.location.href).href;
    } catch {
      return this.url;
    }
  }

  private ensureAudio(): HTMLAudioElement {
    const src = this.fileUrl();
    if (this.audio && this.audio.src === src) return this.audio;
    this.audio?.pause();
    this.audio?.remove();
    const audio = document.createElement('audio');
    audio.src = src;
    audio.loop = true;
    audio.preload = 'auto';
    audio.autoplay = true;
    audio.setAttribute('playsinline', '');
    audio.style.cssText =
      'position:fixed;width:1px;height:1px;left:0;bottom:0;opacity:0.02;pointer-events:none;';
    audio.addEventListener('playing', () => {
      if (!this.desiredPlay) {
        audio.pause();
        return;
      }
      this.playing = true;
      this.error = null;
      this.clearGestureUnlock();
      this.emit();
    });
    audio.addEventListener('pause', () => {
      if (this.desiredPlay) return;
      this.playing = false;
      this.emit();
    });
    audio.addEventListener('error', () => {
      this.playing = false;
      this.desiredPlay = false;
      this.error = 'This audio file could not be played.';
      this.emit();
    });
    document.body.appendChild(audio);
    this.audio = audio;
    return audio;
  }

  private async playFile(reportBlock = true) {
    const audio = this.ensureAudio();
    audio.muted = false;
    audio.volume = 1;
    try {
      await audio.play();
      if (!this.desiredPlay) {
        audio.pause();
        this.playing = false;
      } else {
        this.playing = true;
        this.error = null;
        this.clearGestureUnlock();
      }
    } catch {
      this.playing = false;
      if (reportBlock) {
        this.error = 'The browser blocked playback. Press the music button again.';
      }
    }
    this.emit();
  }

  async toggle(url: string): Promise<boolean> {
    this.prepare(url);
    if (!this.url) return false;

    const shouldPlay = !this.isAudible();
    this.desiredPlay = shouldPlay;
    this.clearGestureUnlock();
    this.error = null;

    if (!shouldPlay) {
      this.playing = false;
      if (this.videoId) this.stopYoutube();
      else this.audio?.pause();
      this.emit();
      return false;
    }

    if (this.videoId) {
      this.startYoutube();
      this.playing = true;
      this.emit();
      return true;
    }

    await this.playFile();
    return this.playing;
  }
}

export const weddingMusic = new WeddingMusic();
