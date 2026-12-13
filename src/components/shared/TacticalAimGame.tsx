import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Crosshair, Play, RotateCcw, Trophy } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useSound } from '../../context/SoundContext';
import { SectionHeader } from './HUDPrimitives';

type Difficulty = 'easy' | 'tactical' | 'radiant';

interface TargetNode {
  id: number;
  xPct: number;
  yPct: number;
  sizePx: number;
  spawnedAt: number;
}

interface HitFeedback {
  id: number;
  xPct: number;
  yPct: number;
  label: string;
  isBullseye: boolean;
}

interface TacticalAimGameProps {
  compact?: boolean;
}

const BEST_SCORE_KEY = 'rajkaran_aim_range_best';

const DIFFICULTY_CFG: Record<
  Difficulty,
  { sizeDesktop: number; sizeMobile: number; lifeMs: number; maxTargets: number }
> = {
  easy: { sizeDesktop: 56, sizeMobile: 62, lifeMs: 1850, maxTargets: 2 },
  tactical: { sizeDesktop: 44, sizeMobile: 52, lifeMs: 1300, maxTargets: 3 },
  radiant: { sizeDesktop: 34, sizeMobile: 44, lifeMs: 920, maxTargets: 3 },
};

export const TacticalAimGame: React.FC<TacticalAimGameProps> = ({ compact = false }) => {
  const { t } = useLanguage();
  const { play } = useSound();

  const [difficulty, setDifficulty] = useState<Difficulty>('tactical');
  const [phase, setPhase] = useState<'idle' | 'playing' | 'finished'>('idle');
  const [timeLeft, setTimeLeft] = useState(30);
  const [score, setScore] = useState(0);
  const [hits, setHits] = useState(0);
  const [shots, setShots] = useState(0);
  const [streak, setStreak] = useState(0);
  const [reactions, setReactions] = useState<number[]>([]);
  const [targets, setTargets] = useState<TargetNode[]>([]);
  const [feedbacks, setFeedbacks] = useState<HitFeedback[]>([]);
  const [bestScore, setBestScore] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem(BEST_SCORE_KEY));
      return Number.isFinite(saved) ? saved : 0;
    } catch {
      return 0;
    }
  });

  const nextIdRef = useRef(1);
  const arenaRef = useRef<HTMLDivElement>(null);

  const spawnTarget = useCallback(
    (mode: Difficulty): TargetNode => {
      const cfg = DIFFICULTY_CFG[mode];
      const sizePx = compact ? cfg.sizeMobile : cfg.sizeDesktop;
      return {
        id: nextIdRef.current++,
        xPct: 12 + Math.random() * 76,
        yPct: 14 + Math.random() * 72,
        sizePx,
        spawnedAt: performance.now(),
      };
    },
    [compact]
  );

  const startRound = () => {
    play('unlock');
    setScore(0);
    setHits(0);
    setShots(0);
    setStreak(0);
    setReactions([]);
    setFeedbacks([]);
    setTimeLeft(30);
    setTargets([spawnTarget(difficulty), spawnTarget(difficulty)]);
    setPhase('playing');
  };

  // Countdown timer
  useEffect(() => {
    if (phase !== 'playing') return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          setPhase('finished');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  // Spawn & expire targets cleanly during active round
  useEffect(() => {
    if (phase !== 'playing') return;
    const cfg = DIFFICULTY_CFG[difficulty];
    const loop = window.setInterval(() => {
      const now = performance.now();
      setTargets((prev) => {
        const alive = prev.filter((item) => now - item.spawnedAt < cfg.lifeMs);
        while (alive.length < cfg.maxTargets) {
          alive.push(spawnTarget(difficulty));
        }
        return alive;
      });
    }, 240);
    return () => window.clearInterval(loop);
  }, [difficulty, phase, spawnTarget]);

  // Save best score on round finish
  useEffect(() => {
    if (phase !== 'finished') return;
    setTargets([]);
    if (score > bestScore) {
      setBestScore(score);
      try {
        localStorage.setItem(BEST_SCORE_KEY, String(score));
      } catch {
        // Ignore storage failure
      }
    }
  }, [bestScore, phase, score]);

  const handleArenaMiss = () => {
    if (phase !== 'playing') return;
    play('denied');
    setShots((s) => s + 1);
    setStreak(0);
  };

  const handleTargetHit = (
    e: React.MouseEvent<HTMLButtonElement>,
    target: TargetNode
  ) => {
    e.stopPropagation();
    if (phase !== 'playing') return;

    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
    const isBullseye = dist <= rect.width * 0.25;

    const points = isBullseye ? 150 : 100;
    const reactMs = Math.round(performance.now() - target.spawnedAt);

    play(isBullseye ? 'unlock' : 'click');

    setScore((prev) => prev + points);
    setHits((prev) => prev + 1);
    setShots((prev) => prev + 1);
    setStreak((prev) => prev + 1);
    setReactions((prev) => [...prev.slice(-19), reactMs]);

    const fbId = nextIdRef.current++;
    setFeedbacks((prev) => [
      ...prev.slice(-4),
      {
        id: fbId,
        xPct: target.xPct,
        yPct: target.yPct,
        label: isBullseye ? t.range.bullseyeText : t.range.hitText,
        isBullseye,
      },
    ]);
    window.setTimeout(() => {
      setFeedbacks((prev) => prev.filter((f) => f.id !== fbId));
    }, 550);

    setTargets((prev) => {
      const remaining = prev.filter((item) => item.id !== target.id);
      return [...remaining, spawnTarget(difficulty)];
    });
  };

  const accuracy = shots > 0 ? Math.round((hits / shots) * 100) : 100;
  const avgReaction =
    reactions.length > 0
      ? Math.round(reactions.reduce((acc, v) => acc + v, 0) / reactions.length)
      : 0;

  return (
    <div>
      <SectionHeader
        code={t.range.sectionCode}
        title={t.range.title}
        subtitle={t.range.subtitle}
        compact={compact}
      />

      {/* Mode & Live Telemetry Strip */}
      <div className="clip-tactical mb-4 border border-[#ECE8E1]/12 bg-[#0F1318] p-3.5 sm:p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {/* Difficulty Selector */}
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'easy', label: t.range.modeEasy },
                { id: 'tactical', label: t.range.modeTactical },
                { id: 'radiant', label: t.range.modeRadiant },
              ] as const
            ).map((mode) => (
              <button
                key={mode.id}
                type="button"
                disabled={phase === 'playing'}
                onClick={() => {
                  play('click');
                  setDifficulty(mode.id);
                }}
                className={`px-3 py-1.5 font-mono-tech text-[10px] font-bold tracking-wider transition disabled:opacity-60 ${
                  difficulty === mode.id
                    ? 'bg-[#FF4655] text-white'
                    : 'border border-[#ECE8E1]/15 bg-[#151A22] text-[#9AA4B2] hover:text-[#ECE8E1]'
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-3 gap-2 font-mono-tech text-[10px] sm:flex sm:items-center sm:gap-5">
            <div>
              <span className="block text-[#636E7B]">{t.range.scoreLabel}</span>
              <span className="font-display text-lg font-bold text-[#ECE8E1]">{score}</span>
            </div>
            <div>
              <span className="block text-[#636E7B]">{t.range.accuracyLabel}</span>
              <span className="font-display text-lg font-bold text-[#22C55E]">{accuracy}%</span>
            </div>
            <div>
              <span className="block text-[#636E7B]">{t.range.streakLabel}</span>
              <span className="font-display text-lg font-bold text-[#FF4655]">{streak}</span>
            </div>
            <div>
              <span className="block text-[#636E7B]">{t.range.reactionLabel}</span>
              <span className="font-display text-lg font-bold text-[#ECE8E1]">
                {avgReaction > 0 ? `${avgReaction}ms` : '--'}
              </span>
            </div>
            <div>
              <span className="block text-[#636E7B]">{t.range.timeLabel}</span>
              <span
                className={`font-display text-lg font-bold ${
                  timeLeft <= 5 && phase === 'playing' ? 'text-[#FF4655]' : 'text-[#ECE8E1]'
                }`}
              >
                {timeLeft}s
              </span>
            </div>
            <div>
              <span className="inline-flex items-center gap-1 text-[#636E7B]">
                <Trophy className="h-3 w-3 text-[#FF4655]" />
                {t.range.bestLabel}
              </span>
              <span className="block font-display text-lg font-bold text-[#ECE8E1]">
                {bestScore}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Range Arena */}
      <div
        ref={arenaRef}
        onClick={handleArenaMiss}
        style={{ touchAction: 'manipulation' }}
        className={`clip-tactical-lg relative w-full select-none overflow-hidden border border-[#ECE8E1]/15 bg-[#080A0D] ${
          compact ? 'h-[340px]' : 'h-[420px]'
        } ${phase === 'playing' ? 'cursor-crosshair' : ''}`}
      >
        <div className="bg-tactical-grid pointer-events-none absolute inset-0 opacity-70" />
        {/* Range Center Crosshair Guides */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 h-[1px] bg-[#ECE8E1]/5"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 w-[1px] bg-[#ECE8E1]/5"
        />

        {/* Idle / Finished Overlay */}
        {phase !== 'playing' && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#080A0D]/80 p-5 text-center backdrop-blur-[2px]"
          >
            <Crosshair className="mb-3 h-10 w-10 text-[#FF4655]" />
            <h3 className="font-display text-2xl font-bold tracking-wider text-[#ECE8E1] sm:text-3xl">
              {phase === 'idle' ? t.range.idleTitle : t.range.finishedTitle}
            </h3>

            {phase === 'finished' ? (
              <div className="mt-3 flex flex-wrap justify-center gap-4 font-mono-tech text-xs text-[#9AA4B2]">
                <span>
                  {t.range.scoreLabel}: <strong className="text-[#ECE8E1]">{score}</strong>
                </span>
                <span>
                  {t.range.accuracyLabel}: <strong className="text-[#22C55E]">{accuracy}%</strong>
                </span>
                <span>
                  {t.range.reactionLabel}:{' '}
                  <strong className="text-[#FF4655]">
                    {avgReaction > 0 ? `${avgReaction}ms` : '--'}
                  </strong>
                </span>
              </div>
            ) : (
              <p className="mt-2 max-w-md text-xs text-[#9AA4B2] sm:text-sm">{t.range.idleHint}</p>
            )}

            <button
              type="button"
              onClick={startRound}
              className="clip-tactical-sm mt-5 inline-flex items-center gap-2 bg-[#FF4655] px-6 py-3 font-mono-tech text-xs font-bold tracking-[0.18em] text-white transition hover:bg-[#FF2E42] active:scale-95"
            >
              {phase === 'idle' ? <Play className="h-4 w-4" /> : <RotateCcw className="h-4 w-4" />}
              <span>{phase === 'idle' ? t.range.startBtn : t.range.restartBtn}</span>
            </button>
          </div>
        )}

        {/* Active Targets */}
        {phase === 'playing' &&
          targets.map((target) => (
            <button
              key={target.id}
              type="button"
              aria-label="Tactical target"
              onClick={(e) => handleTargetHit(e, target)}
              style={{
                left: `${target.xPct}%`,
                top: `${target.yPct}%`,
                width: `${target.sizePx}px`,
                height: `${target.sizePx}px`,
              }}
              className="group absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#FF4655] bg-[#FF4655]/20 transition-transform active:scale-90"
            >
              <span className="pointer-events-none absolute inset-2 rounded-full border border-[#ECE8E1]/60" />
              <span className="pointer-events-none absolute top-1/2 left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ECE8E1] shadow-[0_0_8px_#FF4655]" />
            </button>
          ))}

        {/* Floating Hit Feedback */}
        {feedbacks.map((fb) => (
          <span
            key={fb.id}
            style={{ left: `${fb.xPct}%`, top: `${fb.yPct}%` }}
            className={`pointer-events-none absolute -translate-x-1/2 -translate-y-8 font-mono-tech text-[11px] font-bold tracking-wider ${
              fb.isBullseye ? 'text-[#22C55E]' : 'text-[#ECE8E1]'
            }`}
          >
            {fb.label}
          </span>
        ))}
      </div>
    </div>
  );
};
