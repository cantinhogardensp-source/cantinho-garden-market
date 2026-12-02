import { Music, Pause, Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import music from "@/assets/musica-ambiente.mp3.asset.json";

/** Ambient music toggle: off by default, starts only when the visitor presses it. */
export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.4);

  useEffect(() => () => audioRef.current?.pause(), []);

  const toggle = async () => {
    if (!audioRef.current) {
      const audio = new Audio(music.url);
      audio.loop = true;
      audio.volume = volume;
      audioRef.current = audio;
    }
    const audio = audioRef.current;
    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }
    try {
      await audio.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  const changeVolume = (value: number) => {
    setVolume(value);
    if (audioRef.current) audioRef.current.volume = value;
  };

  return (
    <div className="fixed bottom-5 left-5 z-40 flex items-center gap-2 rounded-full border border-gold/60 bg-background/95 p-1.5 shadow-soft backdrop-blur">
      <button
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? "Desligar música ambiente" : "Ligar música ambiente"}
        title={playing ? "Desligar música ambiente" : "Ligar música ambiente"}
        className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full bg-secondary text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
      >
        {playing ? (
          <span className="flex h-5 items-end gap-0.5" aria-hidden="true">
            <span className="animate-eq h-full w-1 rounded-full bg-current" />
            <span className="animate-eq h-full w-1 rounded-full bg-current [animation-delay:0.25s]" />
            <span className="animate-eq h-full w-1 rounded-full bg-current [animation-delay:0.5s]" />
            <Pause className="sr-only" />
          </span>
        ) : (
          <Music className="size-5" />
        )}
      </button>
      {playing ? (
        <label className="flex items-center gap-2 pr-3 text-primary">
          <Volume2 className="size-4 shrink-0" aria-hidden="true" />
          <span className="sr-only">Volume da música</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={volume}
            onChange={(event) => changeVolume(Number(event.target.value))}
            className="h-1.5 w-24 cursor-pointer accent-primary"
          />
        </label>
      ) : null}
    </div>
  );
}
