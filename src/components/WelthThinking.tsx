import React, { useEffect, useState } from 'react';

type Mode = 'chat' | 'explain' | 'data' | 'news';

// Stage sets per intent. Only "data"/"news" queries actually touch the market
// data pipeline, so only those should claim to fetch data / run analysis.
const STAGE_SETS: Record<Mode, string[]> = {
  chat: ['Thinking', 'Composing a reply'],
  explain: ['Understanding your question', 'Gathering context', 'Composing response'],
  data: ['Resolving symbol', 'Fetching market data', 'Running the numbers', 'Writing analysis'],
  news: ['Scanning recent news', 'Reading market sentiment', 'Summarizing'],
};

// Lightweight client-side intent guess — mirrors the backend router loosely.
// Goal is only to avoid showing irrelevant stages (e.g. "Running technical
// analysis" for a "hi"), not to be a perfect classifier.
function classifyQuery(query?: string): Mode {
  const s = (query || '').toLowerCase().trim();
  if (!s) return 'explain';

  const greeting = /^(hi|hey|hello|yo|hola|namaste|sup|thanks|thank you|thx|thankyou|bye|ok|okay|cool|nice|great|good\s*(morning|afternoon|evening|night|day)?|how\s*are\s*you|what'?s\s*up|who\s*are\s*you)\b/;
  if (greeting.test(s) || s.split(/\s+/).length <= 2) return 'chat';

  const priceTa = /\b(price|quote|ltp|rsi|macd|moving\s*average|sma|ema|bollinger|chart|technical|support|resistance|trend|breakout|candlestick|buy|sell|target|entry|exit|should i (buy|sell)|analy[sz]e|analysis)\b/;
  if (priceTa.test(s)) return 'data';

  const news = /\b(news|headline|headlines|latest|sentiment|announce|announcement|earnings|results)\b/;
  if (news.test(s)) return 'news';

  return 'explain';
}

interface WelthThinkingProps {
  query?: string;
}

const WelthThinking: React.FC<WelthThinkingProps> = ({ query }) => {
  const mode = classifyQuery(query);
  const STAGES = STAGE_SETS[mode];
  // The ticker-tape skeleton suggests live data streaming — only honest for
  // queries that actually hit the market-data pipeline.
  const showDataSkeleton = mode === 'data' || mode === 'news';
  const headerLabel = mode === 'chat' ? 'Welth · typing' : 'Welth · processing';
  const [stageIdx, setStageIdx] = useState(0);

  useEffect(() => {
    setStageIdx(0);
    const id = setInterval(() => {
      setStageIdx((i) => (i + 1) % STAGES.length);
    }, 1400);
    return () => clearInterval(id);
  }, [STAGES.length]);

  return (
    <div className="flex items-start gap-3">
      {/* Monogram */}
      <div className="flex-shrink-0 w-8 h-8 rounded-md border border-emerald-500/40 bg-emerald-500/10 flex items-center justify-center">
        <span className="font-mono text-[11px] font-bold text-emerald-600 dark:text-emerald-400 tracking-tight">
          W
        </span>
      </div>

      <div className="flex-1 min-w-0 max-w-2xl">
        <div className="font-mono text-[10px] uppercase tracking-widest text-light-500 dark:text-light-400 mb-1.5">
          {headerLabel}
        </div>

        <div className="rounded-md border border-gray-200 dark:border-dark-50/60 bg-white dark:bg-dark-100 px-4 py-3">
          {/* Live status line */}
          <div className="flex items-center gap-2 mb-3">
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="font-mono text-xs text-gray-700 dark:text-light-300 transition-opacity duration-200">
              {STAGES[stageIdx]}
              <span className="inline-block w-3 text-emerald-600 dark:text-emerald-400">
                <Dots />
              </span>
            </span>
          </div>

          {/* Ticker-tape skeleton — only shown for queries that actually pull
              market data, so a greeting / concept question doesn't pretend to
              be streaming live data. */}
          {showDataSkeleton && (
            <div className="space-y-2">
              <SkeletonRow widths={['w-14', 'w-20', 'w-12', 'w-24']} />
              <SkeletonRow widths={['w-16', 'w-16', 'w-24', 'w-12']} />
              <SkeletonRow widths={['w-12', 'w-24', 'w-14', 'w-20']} />
            </div>
          )}

          {/* Progress bar */}
          <div className="mt-3 h-[2px] w-full overflow-hidden rounded-full bg-gray-100 dark:bg-dark-50/40">
            <div className="h-full w-1/3 bg-gradient-to-r from-transparent via-emerald-500 to-transparent animate-[welth_sweep_1.6s_ease-in-out_infinite]" />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes welth_sweep {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(400%); }
        }
        @keyframes welth_dots {
          0%, 20% { content: ''; }
          40% { content: '.'; }
          60% { content: '..'; }
          80%, 100% { content: '...'; }
        }
      `}</style>
    </div>
  );
};

const Dots: React.FC = () => {
  const [n, setN] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setN((x) => (x + 1) % 4), 350);
    return () => clearInterval(id);
  }, []);
  return <>{'.'.repeat(n)}</>;
};

const SkeletonRow: React.FC<{ widths: string[] }> = ({ widths }) => (
  <div className="flex items-center gap-3">
    {widths.map((w, i) => (
      <div
        key={i}
        className={`h-2 ${w} rounded bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 dark:from-dark-50/60 dark:via-dark-50/30 dark:to-dark-50/60 bg-[length:200%_100%] animate-shimmer`}
      />
    ))}
  </div>
);

export default WelthThinking;
