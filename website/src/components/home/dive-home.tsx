'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';
import { latestReleaseUrl } from '@/lib/shared';
import { SITE_LOCALE_META, type SiteLocale } from '@/lib/site-locales';
import type { HomeLocaleCopy } from '@/lib/home-i18n-types';
import type { TheaterCopy } from '@/lib/dive-scenarios';
import type { DiveCopy } from '@/lib/dive-copy-types';
import { Theater } from './theater';
import { HomeHero } from './home-hero';

const MCP_SNIPPET = `{
  "mcpServers": {
    "divemakeup": {
      "command": "dive-launcher",
      "args": ["--mcp-stdio"]
    }
  }
}`;

export interface DiveHomeSharedCopy {
  liveBarStop: string;
  approvalCard: HomeLocaleCopy['interactive']['approvalCard'];
  ecosystemLabel: string;
  mcpConsentNote: string;
  compare: HomeLocaleCopy['compare'];
  downloads: HomeLocaleCopy['downloads'];
  faq: HomeLocaleCopy['faq'];
}

// Where each card of the feature map leads.
const GROUP_TARGETS = ['island', 'ways', 'safety', 'models', 'privacy', 'extend'];

const PLATFORMS = [
  'Alibaba Bailian', 'OpenRouter', 'OpenCode Go', 'Gemini', 'OpenAI', 'Doubao', 'DeepSeek', 'MOSS',
  'SiliconFlow', 'ModelScope', 'BigModel', 'Ollama', 'LM Studio', 'Lemonade', 'oMLX', 'llama.cpp',
];

// Screenshot sizes in CSS pixels; the files are rendered at twice that.
const SHOT_SIZE = {
  welcome: [680, 600], guide: [860, 580], 'quick-settings': [368, 658], 'your-ai': [368, 602], screen: [920, 640],
  'island-idle': [288, 56], 'island-listening': [288, 56], 'island-thinking': [288, 56], 'island-working': [288, 56], 'island-reply': [520, 118],
} as const;

type ShotName = keyof typeof SHOT_SIZE;

const ISLAND_STATES: ShotName[] = ['island-idle', 'island-listening', 'island-thinking', 'island-working', 'island-reply'];

export function DiveHome({
  locale,
  dive,
  theater,
  shared: copy,
}: {
  locale: SiteLocale;
  dive: DiveCopy;
  theater: TheaterCopy;
  shared: DiveHomeSharedCopy;
}) {
  const meta = SITE_LOCALE_META[locale];

  const shot = (name: ShotName, alt: string, className = '') => {
    const [width, height] = SHOT_SIZE[name];
    return (['light', 'dark'] as const).map((mode) => (
      <img
        key={mode}
        src={`/shots/${locale}/${name}-${mode}.webp`}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        className={`h-auto max-w-full ${mode === 'light' ? 'block dark:hidden' : 'hidden dark:block'} ${className}`}
      />
    ));
  };

  return (
    <div className="dm-page min-h-screen bg-dm-canvas text-dm-ink">
      <SiteHeader locale={locale} activePage="home" />

      <HomeHero dive={dive} />

      <section id="live-demo" className="scroll-mt-20 px-5 pt-16 pb-20 sm:px-6">
        <div className="mx-auto max-w-[1160px]">
          <header className="mb-8 text-center">
            <h2 className="text-balance text-[clamp(1.6rem,3vw,2.1rem)] font-semibold tracking-[-0.025em]">{theater.title}</h2>
            <p className="mt-2 text-[15px] text-dm-muted">{theater.sub}</p>
          </header>
          <Theater copy={theater} stopLabel={copy.liveBarStop} locale={locale} />
        </div>
      </section>

      <Section id="how" soft title={dive.map.title} sub={dive.map.sub}>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {dive.map.groups.map((group, index) => (
            <a key={group.name} href={`#${GROUP_TARGETS[index]}`} className="dm-card dm-card-link group flex flex-col p-6">
              <span className="flex items-center justify-between">
                <span className="text-[18px] font-semibold tracking-tight">{group.name}</span>
                <span className="text-dm-muted transition-transform group-hover:translate-y-1" aria-hidden="true">↓</span>
              </span>
              <ul className="mt-4 space-y-3">
                {group.items.map((item) => (
                  <li key={item.t}>
                    <span className="block text-[14px] font-semibold">{item.t}</span>
                    <span className="block text-[13.5px] leading-relaxed text-dm-muted">{item.d}</span>
                  </li>
                ))}
              </ul>
            </a>
          ))}
        </div>
      </Section>

      <Section id="ways" title={dive.ways.title} sub={dive.ways.sub}>
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {(
            [
              [dive.ways.doTitle, dive.ways.doBody, 'welcome'],
              [dive.ways.showTitle, dive.ways.showBody, 'guide'],
            ] as const
          ).map(([title, body, name]) => (
            <figure key={title} className="flex flex-col">
              <div className="dm-plate flex-1">
                <div className="dm-frame">{shot(name, title, 'w-full')}</div>
              </div>
              <figcaption className="mt-5">
                <h3 className="text-[20px] font-semibold tracking-tight">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-dm-ink-2">{body}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section id="island" soft title={dive.island.title} sub={dive.island.sub}>
        <IslandStates dive={dive} renderShot={(name, alt) => shot(name, alt)} />
      </Section>

      <Section id="safety" title={dive.safety.title} sub={dive.safety.sub}>
        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_400px]">
          <div className="space-y-6">
            <SafetyModes safety={dive.safety} />
            <ApprovalTry card={copy.approvalCard} />
          </div>
          <div className="dm-plate mx-auto flex w-full max-w-[400px] justify-center">{shot('quick-settings', dive.safety.title)}</div>
        </div>
      </Section>

      <Section id="models" soft title={dive.models.title} sub={dive.models.sub}>
        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_400px]">
          <div className="grid gap-4 sm:grid-cols-2">
            {dive.models.points.map((point) => (
              <div key={point.t} className="dm-card p-5">
                <h3 className="text-[15.5px] font-semibold">{point.t}</h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-dm-muted">{point.d}</p>
              </div>
            ))}
          </div>
          <div className="dm-plate mx-auto flex w-full max-w-[400px] justify-center">{shot('your-ai', dive.models.title)}</div>
        </div>
        <ul className="mt-10 flex flex-wrap justify-center gap-2" aria-label={copy.ecosystemLabel}>
          {PLATFORMS.map((name) => (
            <li key={name} className="rounded-full border border-dm-border bg-dm-surface px-3.5 py-1.5 text-[13px] font-medium text-dm-ink-2">
              {name}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="privacy" title={dive.privacy.title} sub={dive.privacy.sub}>
        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[360px_minmax(0,1fr)]">
          <ul className="divide-y divide-dm-border">
            {dive.privacy.points.map((point) => (
              <li key={point.t} className="py-4">
                <h3 className="text-[15.5px] font-semibold">{point.t}</h3>
                <p className="mt-1 text-[14px] leading-relaxed text-dm-muted">{point.d}</p>
              </li>
            ))}
          </ul>
          <div className="dm-plate">
            <div className="dm-frame">{shot('screen', dive.privacy.title, 'w-full')}</div>
          </div>
        </div>
      </Section>

      <Section id="extend" soft title={dive.extend.title} sub={dive.extend.sub}>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          <div className="dm-card flex flex-col p-6">
            <h3 className="text-[18px] font-semibold">{dive.extend.skills.t}</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-dm-ink-2">{dive.extend.skills.d}</p>
            <Link href={meta.skillsHref} className="mt-auto pt-4 text-[14px] font-semibold text-dm-accent">
              {dive.extend.skillsLink} →
            </Link>
          </div>
          <McpCard title={dive.extend.mcp.t} body={dive.extend.mcp.d} note={copy.mcpConsentNote} copyLabel={copy.downloads.copyBtn} copiedLabel={copy.downloads.copiedBtn} />
          <div className="dm-card flex flex-col p-6">
            <h3 className="text-[18px] font-semibold">{dive.extend.replay.t}</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-dm-ink-2">{dive.extend.replay.d}</p>
            <ol className="mt-4 space-y-1.5" aria-hidden="true">
              {theater.scenes[4].steps.map((label, index) => (
                <li key={label} className="flex items-center gap-2.5 rounded-xl bg-dm-subtle px-3 py-2">
                  <span className="text-[12px] font-semibold text-dm-muted tabular-nums">{index + 1}</span>
                  <span className="min-w-0 flex-1 text-[13px] font-medium">{label}</span>
                  <span className="text-[14px] text-dm-muted">↩</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      <Section id="compare" title={copy.compare.title} sub={copy.compare.subtitle}>
        <div className="dm-card mt-10 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-[14px]">
            <thead>
              <tr className="border-b border-dm-border bg-dm-subtle">
                <th className="px-5 py-4 font-semibold text-dm-muted">{copy.compare.colDim}</th>
                <th className="px-5 py-4 font-semibold text-dm-muted">{copy.compare.colClosed}</th>
                <th className="px-5 py-4 font-semibold">{copy.compare.colDive}</th>
              </tr>
            </thead>
            <tbody>
              {copy.compare.rows.map(([dimension, closed, open]) => (
                <tr key={dimension} className="border-b border-dm-border last:border-0">
                  <td className="px-5 py-3.5 font-semibold">{dimension}</td>
                  <td className="px-5 py-3.5 text-dm-muted">{closed}</td>
                  <td className="px-5 py-3.5 font-medium">{open}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Downloads copy={copy.downloads} docsHref={meta.docsHref} />

      <Section id="faq" title={copy.faq.title}>
        <div className="mx-auto mt-8 max-w-[760px] divide-y divide-dm-border border-y border-dm-border">
          {copy.faq.items.map((item, index) => (
            <details key={item.q} open={index === 0} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-semibold">
                {item.q}
                <span className="text-dm-muted transition-transform group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="mt-2.5 text-[15px] leading-[1.75] text-dm-ink-2">{item.a}</p>
            </details>
          ))}
        </div>
      </Section>

      <SiteFooter locale={locale} activePage="home" />
    </div>
  );
}

function Section({ id, soft = false, title, sub, children }: { id: string; soft?: boolean; title: string; sub?: string; children: ReactNode }) {
  return (
    <section id={id} className={`scroll-mt-16 px-5 py-20 sm:px-6 sm:py-24 ${soft ? 'bg-dm-soft' : ''}`}>
      <div className="mx-auto max-w-[1080px]">
        <header className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-[clamp(1.8rem,3.8vw,2.6rem)] leading-[1.15] font-semibold tracking-[-0.028em]">{title}</h2>
          {sub && <p className="mt-3 text-balance text-[16px] leading-[1.7] text-dm-muted">{sub}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}

function IslandStates({ dive, renderShot }: { dive: DiveCopy; renderShot: (name: ShotName, alt: string) => ReactNode }) {
  const [selected, setSelected] = useState(1);
  const state = dive.island.states[selected];
  return (
    <div className="mx-auto mt-10 max-w-[760px]">
      <div className="flex flex-wrap justify-center gap-2" role="group" aria-label={dive.island.title}>
        {dive.island.states.map((item, index) => (
          <button key={item.t} type="button" aria-pressed={index === selected} onClick={() => setSelected(index)} className={`dm-chip ${index === selected ? 'dm-chip-on' : ''}`}>
            {item.t}
          </button>
        ))}
      </div>
      <div className="dm-card mt-6 flex min-h-[240px] flex-col items-center justify-center gap-6 px-6 py-10">
        <div className="flex min-h-[118px] items-center justify-center">{renderShot(ISLAND_STATES[selected], state.t)}</div>
        <p className="max-w-md text-balance text-center text-[15px] text-dm-ink-2" aria-live="polite">{state.d}</p>
      </div>
    </div>
  );
}

function SafetyModes({ safety }: { safety: DiveCopy['safety'] }) {
  const [mode, setMode] = useState(1);
  // Per mode: what happens to searching, form filling, deleting and paying.
  const verdicts = [['go', 'go', 'go', 'go'], ['go', 'go', 'ask', 'ask'], ['ask', 'ask', 'ask', 'ask'], ['no', 'no', 'no', 'no']] as const;
  return (
    <div className="dm-card p-5 sm:p-6">
      <div className="grid grid-cols-2 gap-1 rounded-2xl bg-dm-subtle p-1 sm:grid-cols-4" role="group" aria-label={safety.title}>
        {safety.modes.map((label, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={index === mode}
            onClick={() => setMode(index)}
            className={`rounded-xl px-2 py-2.5 text-[13.5px] font-semibold transition ${index === mode ? (index === 0 ? 'bg-[#b42318] text-white' : 'bg-dm-cta text-dm-on-cta') : 'text-dm-ink-2 hover:bg-dm-surface'}`}
          >
            {label}
          </button>
        ))}
      </div>
      <p className="mt-3 min-h-[3.2em] text-[14px] leading-relaxed text-dm-ink-2">{safety.modeDesc[mode]}</p>
      <ul className="mt-3 divide-y divide-dm-border" aria-live="polite">
        {safety.actions.map((action, index) => {
          const verdict = verdicts[mode][index];
          return (
            <li key={action} className="flex items-center justify-between gap-3 py-2.5">
              <span className="text-[14px] font-medium">{action}</span>
              <span className={`dm-verdict dm-verdict-${verdict}`}>{safety[verdict]}</span>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 border-t border-dm-border pt-3 text-[13px] leading-relaxed text-dm-muted">{safety.floor}</p>
    </div>
  );
}

type ApprovalCopy = DiveHomeSharedCopy['approvalCard'];

/** The separate approval window: it accepts only a press held long enough. */
function ApprovalTry({ card }: { card: ApprovalCopy }) {
  const [state, setState] = useState<'idle' | 'arming' | 'approved'>('idle');
  return (
    <div className="dm-approval p-5 sm:p-6">
      <h3 className="text-[15.5px] font-semibold">{card.title}</h3>
      <div className="mt-3 rounded-xl bg-white/8 p-3.5">
        <p className="text-[14.5px] font-semibold">{card.action}</p>
        <p className="mt-1 font-mono text-[11.5px] opacity-75">{card.target}</p>
      </div>
      <button
        type="button"
        onClick={() => {
          if (state === 'approved') return setState('idle');
          if (state === 'arming') return;
          setState('arming');
          window.setTimeout(() => setState('approved'), 350);
        }}
        className={`mt-4 rounded-lg px-4 py-2.5 text-[13.5px] font-semibold transition ${state === 'approved' ? 'bg-[#4ccf8a] text-[#0c2a1c]' : 'bg-[#ffb020] text-[#1c1f26]'}`}
      >
        {state === 'idle' ? card.idleBtn : state === 'arming' ? card.armingBtn : card.approvedBtn}
      </button>
      <p className="mt-3 text-[12.5px] opacity-70">{card.stopNotice}</p>
    </div>
  );
}

function McpCard({ title, body, note, copyLabel, copiedLabel }: { title: string; body: string; note: string; copyLabel: string; copiedLabel: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="dm-card flex flex-col p-6">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-[18px] font-semibold">{title}</h3>
        <button
          type="button"
          onClick={() => {
            navigator.clipboard?.writeText(MCP_SNIPPET).catch(() => {});
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1800);
          }}
          className="rounded-full bg-dm-subtle px-3 py-1 text-[12px] font-semibold"
        >
          {copied ? copiedLabel : copyLabel}
        </button>
      </div>
      <p className="mt-2 text-[14px] leading-relaxed text-dm-ink-2">{body}</p>
      <pre className="mt-4 overflow-x-auto rounded-xl bg-dm-subtle p-3 font-mono text-[11.5px] leading-relaxed">
        <code>{MCP_SNIPPET}</code>
      </pre>
      <p className="mt-3 text-[12px] leading-relaxed text-dm-muted">{note}</p>
    </div>
  );
}

type DownloadCopy = DiveHomeSharedCopy['downloads'];

function Downloads({ copy, docsHref }: { copy: DownloadCopy; docsHref: string }) {
  const systems = [['macos', 'macOS 14+'], ['windows', 'Windows 10/11'], ['linux', 'Linux']] as const;
  return (
    <section id="platforms" className="scroll-mt-16 bg-dm-soft px-5 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-[1080px] text-center">
        <h2 className="text-balance text-[clamp(1.8rem,3.8vw,2.6rem)] font-semibold tracking-[-0.028em]">{copy.title}</h2>
        <p className="mx-auto mt-3 max-w-xl text-[16px] text-dm-muted">{copy.subtitle}</p>
        <div className="mt-10 grid gap-4 text-left md:grid-cols-3">
          {systems.map(([key, label]) => (
            <a key={key} href={latestReleaseUrl} target="_blank" rel="noreferrer" className="dm-card dm-card-link flex flex-col p-6">
              <span className="text-[19px] font-semibold">{label}</span>
              <span className="mt-2 text-[14px] leading-relaxed text-dm-muted">{copy.osDesc[key]}</span>
              <span className="mt-auto pt-4 text-[14px] font-semibold text-dm-accent">{copy.downloadBtn} →</span>
            </a>
          ))}
        </div>
        <Link href={docsHref} className="dm-button-quiet mt-8 inline-flex">
          {copy.docsBtn}
        </Link>
      </div>
    </section>
  );
}
