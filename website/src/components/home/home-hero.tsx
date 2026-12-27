'use client';

import { useEffect, useState } from 'react';
import {
  CursorClickIcon,
  DownloadMinimalisticIcon,
  Microphone3Icon,
  ShieldCheckIcon,
} from '@/components/icons/solar';
import { latestReleaseUrl, repoUrl } from '@/lib/shared';
import type { DiveCopy } from '@/lib/dive-copy-types';
import { Mascot, type Mood } from './mascot';

const POINT_ICONS = [Microphone3Icon, CursorClickIcon, ShieldCheckIcon] as const;

export function HomeHero({ dive }: { dive: DiveCopy }) {
  const [taskIdx, setTaskIdx] = useState(0);
  const [step, setStep] = useState(0);
  const [os, setOs] = useState('');

  const task = dive.hero.tasks[taskIdx];

  useEffect(() => {
    const agent = navigator.userAgent;
    setOs(
      /Mac OS X|Macintosh/.test(agent) && !/iPhone|iPad/.test(agent)
        ? 'macOS'
        : /Windows/.test(agent)
          ? 'Windows'
          : /Linux/.test(agent) && !/Android/.test(agent)
            ? 'Linux'
            : '',
    );
  }, []);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setStep(2);
      return;
    }
    setStep(0);
    const t1 = window.setTimeout(() => setStep(1), 900);
    const t2 = window.setTimeout(() => setStep(2), 2100);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [taskIdx]);

  const pointerPos =
    step === 0
      ? 'translate(188px, 166px)'
      : step === 1
        ? 'translate(242px, 218px)'
        : 'translate(212px, 270px)';
  const mood: Mood = step === 0 ? 'thinking' : step === 1 ? 'working' : 'done';

  const hasRuby = Boolean(
    dive.hero.rubyTarget && dive.hero.rubyNote && dive.hero.title.includes(dive.hero.rubyTarget),
  );

  const renderTitle = () => {
    if (hasRuby && dive.hero.rubyTarget && dive.hero.rubyNote) {
      const [prefix, suffix] = dive.hero.title.split(dive.hero.rubyTarget);
      return (
        <span className="inline-block pt-4 sm:whitespace-nowrap">
          {prefix}
          <span className="whitespace-nowrap">
            <span className="relative inline-block">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-full mb-1 text-center font-sans text-[12.5px] leading-none font-semibold tracking-[0.06em] whitespace-nowrap text-dm-accent sm:text-[13.5px]"
              >
                {dive.hero.rubyNote}
              </span>
              <span>{dive.hero.rubyTarget}</span>
              <span className="sr-only">（{dive.hero.rubyNote}）</span>
            </span>
            {suffix}
          </span>
        </span>
      );
    }
    return dive.hero.title;
  };

  return (
    <section
      id="surface"
      className="ceramic-hero-surface border-b border-dm-border px-5 pt-10 pb-14 sm:px-6 sm:pt-14 sm:pb-18"
    >
      <div className="mx-auto grid max-w-[1160px] items-center gap-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <h1
            className={`font-display text-balance font-semibold text-dm-ink ${
              hasRuby
                ? 'text-[clamp(1.75rem,3.3vw,2.88rem)] leading-[1.22] tracking-[-0.028em]'
                : 'text-[clamp(1.9rem,3.5vw,3.15rem)] leading-[1.08] tracking-[-0.035em]'
            }`}
          >
            {renderTitle()}
            <br />
            <span className="dm-underline">{dive.hero.titleAccent}</span>
          </h1>

          <ul className="mt-7 divide-y divide-dm-border border-y border-dm-border">
            {dive.hero.points.map((label, idx) => {
              const Icon = POINT_ICONS[idx];
              return (
                <li key={label} className="flex items-center gap-3 py-3">
                  <Icon size={18} className="shrink-0 text-dm-accent" />
                  <p className="text-[14.5px] font-semibold text-dm-ink">{label}</p>
                </li>
              );
            })}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={latestReleaseUrl} target="_blank" rel="noreferrer" className="dm-button">
              <DownloadMinimalisticIcon size={17} />
              <span>{dive.hero.download}</span>
              {os && <span className="opacity-75">· {os}</span>}
            </a>
            <a href={repoUrl} target="_blank" rel="noreferrer" className="dm-button-quiet">
              {dive.hero.github}
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="bezel-outer">
            <div className="stage-canvas-grid relative min-h-[396px] overflow-hidden rounded-[18px] border border-[#dfddd4] bg-gradient-to-b from-[#f5f4ef] to-[#eae8df] p-4 sm:p-6 dark:border-white/8 dark:from-[#171a20] dark:to-[#101216]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(28rem_12rem_at_50%_0%,rgba(11,107,125,0.09),transparent_72%)] dark:bg-[radial-gradient(28rem_12rem_at_50%_0%,rgba(110,207,221,0.14),transparent_72%)]"
              />

              <div className="relative z-10 mx-auto max-w-[430px] pt-2">
                <div
                  className={`dm-island w-full border border-black/8 dark:border-white/15 ${
                    step === 1 ? 'dm-island-busy' : ''
                  }`}
                >
                  <span className="dm-island-water" aria-hidden="true" />
                  <Mascot mood={mood} className="dm-island-diver" />
                  <span className="relative min-w-0 flex-1 truncate text-left text-[14px] font-semibold text-[#17191d]">
                    {step < 2 ? task.action : task.done}
                  </span>
                </div>
              </div>

              <div className="relative z-10 mx-auto mt-5 max-w-[500px] overflow-hidden rounded-[14px] border border-[#dedcd3] bg-white text-[#17191d] shadow-[0_24px_48px_-24px_rgba(18,20,24,0.22)] dark:border-[#303641] dark:bg-[#1c2027] dark:text-[#eef1f6] dark:shadow-[0_28px_54px_-24px_rgba(0,0,0,0.75)]">
                <div className="flex h-[38px] items-center gap-3 border-b border-[#ececef] bg-[#f6f6f7] px-3.5 dark:border-[#303641] dark:bg-[#232831]">
                  <div className="flex gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                  </div>
                  <span className="text-[12.5px] font-semibold text-[#3a3f47] dark:text-[#d5dae2]">
                    {task.windowTitle}
                  </span>
                </div>
                <div className="space-y-2 p-4">
                  {task.rows.map((row, idx) => (
                    <div
                      key={row}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-3 text-[13.5px] font-medium transition ${
                        idx === step
                          ? 'dm-mark bg-[#fff5ed] text-[#17191d] dark:bg-[#2d231b] dark:text-white'
                          : 'bg-[#f4f5f7] text-[#353a43] dark:bg-[#252a34] dark:text-[#cfd5df]'
                      }`}
                    >
                      <span>{row}</span>
                      <span className="text-[12px] text-[#5f6570] tabular-nums dark:text-[#a9b1be]">
                        {idx < step ? '✓' : idx === step ? task.done : '—'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <svg
                viewBox="0 0 28 28"
                aria-hidden="true"
                className="dm-pointer !z-20"
                style={{ transform: pointerPos }}
              >
                <path
                  d="M4 3l17 9.5-7.6 1.9L10.5 22 4 3z"
                  fill="#17191d"
                  stroke="#ffffff"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap justify-center gap-2 lg:justify-start" role="group">
            {dive.hero.tasks.map((t, idx) => (
              <button
                key={t.label}
                type="button"
                aria-pressed={idx === taskIdx}
                onClick={() => setTaskIdx(idx)}
                className={`dm-chip ${idx === taskIdx ? 'dm-chip-on' : ''}`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
