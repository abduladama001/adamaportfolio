import amaliyaShot from '../assets/screenshots/amaliya.png';
import cotallyShot from '../assets/screenshots/cotally.png';
import masatreatShot from '../assets/screenshots/masatreat.png';
import smartGateShot from '../assets/screenshots/smart-gate.png';
import vibelyShot from '../assets/screenshots/vibely.png';
import waste360Shot from '../assets/screenshots/waste360.png';

interface ProjectArtworkProps {
  slug: string;
  className?: string;
}

const LIVE_SCREENSHOTS: Record<string, {src: string; domain: string}> = {
  cotally: {
    src: cotallyShot,
    domain: 'cotallyapp.vercel.app',
  },
  'event-ticketing': {
    src: vibelyShot,
    domain: 'vibelytickets.vercel.app',
  },
  'hospital-management': {
    src: amaliyaShot,
    domain: 'amaliyahospital.vercel.app',
  },
  'smart-gate': {
    src: smartGateShot,
    domain: 'nitda.smartgate.peermate.site',
  },
  waste360: {
    src: waste360Shot,
    domain: 'waste360.ng',
  },
  masatreat: {
    src: masatreatShot,
    domain: 'masatreat.ng',
  },
};

export default function ProjectArtwork({slug, className = ''}: ProjectArtworkProps) {
  const screenshot = LIVE_SCREENSHOTS[slug];

  return (
    <div
      className={`relative flex h-full w-full flex-col overflow-hidden bg-paper-deep/75 dark:bg-dark-bg ${className}`}
      aria-hidden="true"
    >
      {/* Clean minimalist window chrome */}
      <div className="flex items-center justify-between border-b border-rule/80 dark:border-dark-border px-4 py-2.5 bg-white/60 dark:bg-dark-surface/70 shrink-0">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rule dark:bg-dark-border" />
          <span className="h-2 w-2 rounded-full bg-rule dark:bg-dark-border" />
          <span className="h-2 w-2 rounded-full bg-rule dark:bg-dark-border" />
        </div>
        <span className="font-mono text-[10px] tracking-tight text-slate-copy/70 dark:text-dark-text/50">
          {screenshot ? screenshot.domain : slug}
        </span>
      </div>

      {screenshot ? (
        <div className="relative flex-1 overflow-hidden bg-white dark:bg-dark-surface">
          <img
            src={screenshot.src}
            alt=""
            className="h-full w-full object-cover object-top"
          />
        </div>
      ) : (
        <div className="flex-1 p-3">
          {slug === 'cotally' && (
          <svg viewBox="0 0 320 172" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
            <circle
              cx="84"
              cy="86"
              r="46"
              fill="none"
              className="stroke-rule dark:stroke-dark-border"
              strokeWidth="2"
            />
            <circle cx="84" cy="40" r="8" className="fill-copper dark:fill-copper-dark" />
            <circle cx="128" cy="72" r="8" className="fill-teal dark:fill-teal-dark" />
            <circle cx="111" cy="124" r="8" className="fill-teal dark:fill-teal-dark" />
            <circle cx="57" cy="124" r="8" className="fill-ink dark:fill-dark-text" />
            <circle cx="40" cy="72" r="8" className="fill-ink dark:fill-dark-text" />
            {[26, 52, 78, 104, 130].map((y, idx) => (
              <g key={y}>
                <rect
                  x="160"
                  y={y}
                  width="142"
                  height="20"
                  rx="4"
                  className="fill-white dark:fill-dark-surface stroke-rule dark:stroke-dark-border"
                  strokeWidth="1.2"
                />
                <rect
                  x="170"
                  y={y + 7}
                  width={54 + (idx % 3) * 14}
                  height="6"
                  rx="2"
                  className="fill-slate-copy/25 dark:fill-dark-text/20"
                />
                <rect
                  x="270"
                  y={y + 7}
                  width="22"
                  height="6"
                  rx="2"
                  className={
                    idx === 4
                      ? 'fill-copper dark:fill-copper-dark'
                      : 'fill-teal dark:fill-teal-dark'
                  }
                />
              </g>
            ))}
          </svg>
        )}

        {slug === 'stockwell' && (
          <svg viewBox="0 0 320 172" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
            <path
              d="M28 148H206"
              className="stroke-rule dark:stroke-dark-border"
              strokeWidth="2"
            />
            {[
              {x: 38, y: 78, h: 70, accent: false},
              {x: 66, y: 50, h: 98, accent: false},
              {x: 94, y: 94, h: 54, accent: false},
              {x: 122, y: 36, h: 112, accent: false},
              {x: 150, y: 110, h: 38, accent: true},
              {x: 178, y: 64, h: 84, accent: false},
            ].map((bar) => (
              <rect
                key={bar.x}
                x={bar.x}
                y={bar.y}
                width="18"
                height={bar.h}
                rx="3"
                className={
                  bar.accent
                    ? 'fill-copper dark:fill-copper-dark'
                    : 'fill-teal dark:fill-teal-dark'
                }
              />
            ))}
            {[234, 240, 246, 250, 256, 262, 266, 272, 278, 282, 288, 294, 300].map((bx, i) => (
              <rect
                key={bx}
                x={bx}
                y="26"
                width={i % 2 === 0 ? 2 : 3}
                height="44"
                className="fill-ink/80 dark:fill-dark-text/75"
              />
            ))}
            <rect
              x="228"
              y="90"
              width="76"
              height="58"
              rx="8"
              className="fill-white dark:fill-dark-surface stroke-rule dark:stroke-dark-border"
              strokeWidth="1.5"
            />
            <rect
              x="238"
              y="102"
              width="40"
              height="6"
              rx="2"
              className="fill-slate-copy/30 dark:fill-dark-text/25"
            />
            <rect
              x="238"
              y="116"
              width="56"
              height="6"
              rx="2"
              className="fill-slate-copy/25 dark:fill-dark-text/20"
            />
            <rect
              x="238"
              y="130"
              width="30"
              height="8"
              rx="4"
              className="fill-copper dark:fill-copper-dark"
            />
          </svg>
        )}

        {slug === 'event-ticketing' && (
          <svg viewBox="0 0 320 172" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
            <rect
              x="40"
              y="26"
              width="240"
              height="120"
              rx="12"
              className="fill-white dark:fill-dark-surface stroke-rule dark:stroke-dark-border"
              strokeWidth="1.5"
            />
            <path
              d="M196 26V146"
              className="stroke-rule dark:stroke-dark-border"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <rect
              x="62"
              y="48"
              width="86"
              height="10"
              rx="3"
              className="fill-ink dark:fill-dark-text"
            />
            <rect
              x="62"
              y="70"
              width="112"
              height="6"
              rx="2"
              className="fill-slate-copy/25 dark:fill-dark-text/20"
            />
            <rect
              x="62"
              y="84"
              width="90"
              height="6"
              rx="2"
              className="fill-slate-copy/25 dark:fill-dark-text/20"
            />
            <rect
              x="62"
              y="110"
              width="58"
              height="16"
              rx="8"
              className="fill-teal dark:fill-teal-dark"
            />
            {[
              [214, 48],
              [226, 48],
              [250, 48],
              [262, 48],
              [214, 60],
              [238, 60],
              [262, 60],
              [226, 72],
              [238, 72],
              [250, 72],
              [214, 84],
              [250, 84],
              [262, 84],
              [214, 96],
              [226, 96],
              [250, 96],
            ].map(([qx, qy], i) => (
              <rect
                key={`${qx}-${qy}`}
                x={qx}
                y={qy}
                width="9"
                height="9"
                rx="1.5"
                className={
                  i % 5 === 0
                    ? 'fill-copper dark:fill-copper-dark'
                    : 'fill-ink/85 dark:fill-dark-text/85'
                }
              />
            ))}
          </svg>
        )}

        {slug === 'hospital-management' && (
          <svg viewBox="0 0 320 172" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
            <rect
              x="28"
              y="22"
              width="104"
              height="128"
              rx="10"
              className="fill-white dark:fill-dark-surface stroke-rule dark:stroke-dark-border"
              strokeWidth="1.5"
            />
            <rect
              x="148"
              y="22"
              width="144"
              height="128"
              rx="10"
              className="fill-white dark:fill-dark-surface stroke-rule dark:stroke-dark-border"
              strokeWidth="1.5"
            />
            <circle cx="56" cy="50" r="13" className="fill-teal dark:fill-teal-dark" />
            <path
              d="M56 44v12M50 50h12"
              stroke="#ffffff"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {[78, 94, 110, 126].map((ly, i) => (
              <rect
                key={ly}
                x="42"
                y={ly}
                width={76 - i * 8}
                height="6"
                rx="2"
                className="fill-slate-copy/25 dark:fill-dark-text/20"
              />
            ))}
            {[38, 72, 106].map((cy, i) => (
              <g key={cy}>
                <rect
                  x="162"
                  y={cy}
                  width="116"
                  height="26"
                  rx="6"
                  className="fill-paper-deep/65 dark:fill-dark-bg stroke-rule dark:stroke-dark-border"
                  strokeWidth="1"
                />
                <circle
                  cx="178"
                  cy={cy + 13}
                  r="6"
                  className={
                    i === 0
                      ? 'fill-copper dark:fill-copper-dark'
                      : 'fill-teal dark:fill-teal-dark'
                  }
                />
                <rect
                  x="192"
                  y={cy + 10}
                  width={72 - i * 10}
                  height="6"
                  rx="2"
                  className="fill-slate-copy/35 dark:fill-dark-text/30"
                />
              </g>
            ))}
          </svg>
        )}

        {slug === 'myway' && (
          <svg viewBox="0 0 320 172" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
            <path
              d="M42 94C86 30 144 108 194 60S252 28 278 40"
              fill="none"
              className="stroke-teal dark:stroke-teal-dark"
              strokeWidth="2.5"
              strokeDasharray="5 5"
              strokeLinecap="round"
            />
            <circle cx="42" cy="94" r="7" className="fill-ink dark:fill-dark-text" />
            <circle cx="278" cy="40" r="9" className="fill-copper dark:fill-copper-dark" />
            {[100, 134, 168, 202].map((sx, idx) => (
              <rect
                key={sx}
                x={sx}
                y="120"
                width="26"
                height="28"
                rx="6"
                className={
                  idx === 2
                    ? 'fill-teal dark:fill-teal-dark'
                    : 'fill-white dark:fill-dark-surface stroke-rule dark:stroke-dark-border'
                }
                strokeWidth="1.5"
              />
            ))}
          </svg>
        )}

        {slug === 'smart-gate' && (
          <svg viewBox="0 0 320 172" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
            <rect
              x="120"
              y="16"
              width="80"
              height="140"
              rx="12"
              className="fill-white dark:fill-dark-surface stroke-rule dark:stroke-dark-border"
              strokeWidth="1.5"
            />
            <rect
              x="132"
              y="32"
              width="56"
              height="104"
              rx="6"
              className="fill-paper-deep/60 dark:fill-dark-bg stroke-rule dark:stroke-dark-border"
              strokeWidth="1"
            />
            <path
              d="M146 60v-10h10M174 50h10v10M184 90v10h-10M156 100h-10v-10"
              fill="none"
              className="stroke-teal dark:stroke-teal-dark"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <rect x="34" y="112" width="12" height="44" rx="2" className="fill-ink dark:fill-dark-text" />
            <rect
              x="46"
              y="116"
              width="64"
              height="8"
              rx="4"
              className="fill-copper dark:fill-copper-dark"
            />
            <rect
              x="216"
              y="58"
              width="72"
              height="6"
              rx="2"
              className="fill-slate-copy/30 dark:fill-dark-text/25"
            />
            <rect
              x="216"
              y="74"
              width="52"
              height="6"
              rx="2"
              className="fill-slate-copy/25 dark:fill-dark-text/20"
            />
            <rect
              x="216"
              y="96"
              width="40"
              height="12"
              rx="6"
              className="fill-teal dark:fill-teal-dark"
            />
          </svg>
        )}

        {slug === 'edutrace' && (
          <svg viewBox="0 0 320 172" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
            {[
              [160, 30, 100, 74],
              [160, 30, 220, 74],
              [100, 74, 70, 124],
              [100, 74, 130, 124],
              [220, 74, 190, 124],
              [220, 74, 250, 124],
            ].map(([x1, y1, x2, y2], idx) => (
              <line
                key={idx}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                className="stroke-rule dark:stroke-dark-border"
                strokeWidth="2"
              />
            ))}
            <path
              d="M250 124L220 74L160 30"
              fill="none"
              className="stroke-copper dark:stroke-copper-dark"
              strokeWidth="2.5"
              strokeDasharray="4 4"
            />
            <circle cx="160" cy="30" r="12" className="fill-teal dark:fill-teal-dark" />
            {[
              [100, 74],
              [220, 74],
              [70, 124],
              [130, 124],
              [190, 124],
            ].map(([cx, cy], idx) => (
              <circle
                key={idx}
                cx={cx}
                cy={cy}
                r="10"
                className="fill-white dark:fill-dark-surface stroke-rule dark:stroke-dark-border"
                strokeWidth="2"
              />
            ))}
            <circle cx="250" cy="124" r="10" className="fill-copper dark:fill-copper-dark" />
          </svg>
        )}

        {slug === 'waste360' && (
          <svg viewBox="0 0 320 172" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
            <path d="M28 148H292" className="stroke-rule dark:stroke-dark-border" strokeWidth="2" />
            <rect
              x="44"
              y="76"
              width="58"
              height="72"
              rx="6"
              className="fill-teal/85 dark:fill-teal-dark/80"
            />
            <rect
              x="120"
              y="50"
              width="58"
              height="98"
              rx="6"
              className="fill-copper dark:fill-copper-dark"
            />
            <rect
              x="196"
              y="92"
              width="58"
              height="56"
              rx="6"
              className="fill-teal dark:fill-teal-dark"
            />
            <circle
              cx="274"
              cy="52"
              r="18"
              fill="none"
              className="stroke-rule dark:stroke-dark-border"
              strokeWidth="2"
            />
            <path
              d="M274 34a18 18 0 0 1 18 18"
              fill="none"
              className="stroke-teal dark:stroke-teal-dark"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        )}

        {slug === 'masatreat' && (
          <svg viewBox="0 0 320 172" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
            <rect
              x="34"
              y="20"
              width="112"
              height="132"
              rx="12"
              className="fill-white dark:fill-dark-surface stroke-rule dark:stroke-dark-border"
              strokeWidth="1.5"
            />
            <circle cx="90" cy="64" r="24" className="fill-copper dark:fill-copper-dark" />
            <rect
              x="54"
              y="100"
              width="72"
              height="6"
              rx="2"
              className="fill-slate-copy/30 dark:fill-dark-text/25"
            />
            <rect
              x="54"
              y="122"
              width="72"
              height="16"
              rx="8"
              className="fill-teal dark:fill-teal-dark"
            />
            <rect
              x="166"
              y="34"
              width="122"
              height="28"
              rx="10"
              className="fill-white dark:fill-dark-surface stroke-rule dark:stroke-dark-border"
              strokeWidth="1.5"
            />
            <rect
              x="184"
              y="74"
              width="104"
              height="28"
              rx="10"
              className="fill-teal dark:fill-teal-dark"
            />
            <rect
              x="166"
              y="114"
              width="94"
              height="28"
              rx="10"
              className="fill-white dark:fill-dark-surface stroke-rule dark:stroke-dark-border"
              strokeWidth="1.5"
            />
          </svg>
        )}
        </div>
      )}
    </div>
  );
}
