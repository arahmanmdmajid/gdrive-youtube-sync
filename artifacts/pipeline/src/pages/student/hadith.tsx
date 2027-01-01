import { useEffect, useRef, useState } from "react";
import { Play, Pause, Repeat, ListMusic, Eye, EyeOff } from "lucide-react";
import { StudentLayout } from "@/components/student-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { HADITH, audioSrc, toggleHidden, toggleAllHidden } from "@/lib/hadith";

export default function StudentHadith() {
  const audio = useRef<HTMLAudioElement>(null);
  const [current, setCurrent] = useState<number | null>(null); // 1 to 30
  const [playing, setPlaying] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [playAll, setPlayAll] = useState(false);
  const [hidden, setHidden] = useState<Set<number>>(new Set());
  const allHidden = hidden.size === HADITH.length;

  function play(n: number) {
    const el = audio.current!;
    if (n === current) {
      if (el.paused) void el.play();
      else el.pause();
      return;
    }
    setCurrent(n);
    // Set the source here, inside the tap, so that phones allow playback.
    el.src = import.meta.env.BASE_URL + audioSrc(n);
    void el.play();
  }

  useEffect(() => {
    if (current) document.getElementById(`hadith-${current}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [current]);

  return (
    <StudentLayout>
      <div className="space-y-1 mb-6">
        <h1 className="text-2xl font-semibold">Hifz Ahadith</h1>
        <p className="text-sm text-muted-foreground">Kitab ul Asar, 30 ahadith. Tap play and read along.</p>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        <Button variant="outline" size="sm" className="gap-1.5" onClick={() => setHidden(toggleAllHidden)}>
          {allHidden ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
          {allHidden ? "Show all translations" : "Hide all translations"}
        </Button>
      </div>

      <div className="space-y-4 pb-32">
        {HADITH.map((h, i) => {
          const n = i + 1;
          const active = current === n;
          return (
            <Card key={h.book} id={`hadith-${n}`} className={`scroll-mt-20 ${active ? "border-primary ring-1 ring-primary" : ""}`}>
              <CardContent className="p-5 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="text-sm font-medium">
                    Hadith {n} <span className="text-muted-foreground font-normal">· no. {h.book}</span>
                  </div>
                  <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setHidden((s) => toggleHidden(s, n))}
                    aria-label={hidden.has(n) ? "Show translation" : "Hide translation"}
                    title={hidden.has(n) ? "Show translation" : "Hide translation"}
                  >
                    {hidden.has(n) ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                  </Button>
                  <Button size="sm" variant={active ? "default" : "secondary"} className="gap-1.5" onClick={() => play(n)}>
                    {active && playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    {active && playing ? "Pause" : "Play"}
                  </Button>
                  </div>
                </div>
                <p dir="rtl" lang="ar" className="text-2xl leading-[2.4]" style={{ fontFamily: "Amiri, serif" }}>
                  <span className="text-muted-foreground text-xl">{h.isnad} </span>
                  {h.matn}
                </p>
                {!hidden.has(n) && (
                  <p dir="rtl" lang="ur" className="text-base leading-[2.4] text-muted-foreground" style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}>
                    {h.urdu}
                  </p>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Stays on screen so a long hadith can be paused or replayed while reading. */}
      <div className={`fixed bottom-0 inset-x-0 z-10 border-t border-border bg-background ${current ? "" : "hidden"}`}>
        <div className="mx-auto max-w-3xl px-4 py-3 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-medium">Hadith {current}</span>
            <div className="flex gap-2">
              <Button size="sm" variant={repeat ? "default" : "outline"} aria-pressed={repeat} className="gap-1.5" onClick={() => { setRepeat(!repeat); setPlayAll(false); }}>
                <Repeat className="h-4 w-4" /> Repeat
              </Button>
              <Button size="sm" variant={playAll ? "default" : "outline"} aria-pressed={playAll} className="gap-1.5" onClick={() => { setPlayAll(!playAll); setRepeat(false); }}>
                <ListMusic className="h-4 w-4" /> Play all
              </Button>
            </div>
          </div>
          <audio
            ref={audio}
            controls
            loop={repeat}
            className="w-full"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => { if (playAll && current && current < HADITH.length) play(current + 1); }}
          />
        </div>
      </div>
    </StudentLayout>
  );
}
