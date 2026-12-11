import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { TrophyIcon, PlayIcon } from '@heroicons/react/24/outline';
import { backtestIndiaService as backtestIndia, LeaderboardCard, LeaderboardResponse } from '../../services/backtestIndia';

/**
 * Homepage "Backtesting best performers": the top 3 strategies on Welth Lab.
 * Shows only the name, symbols, owner, backtested return and live return
 * since the backtest ended. Settings are never sent to the browser.
 * The server refreshes live numbers hourly during market hours; the page
 * re-polls every 10 minutes so an open tab picks those up.
 */

const POLL_MS = 10 * 60 * 1000;
const MEDALS = ['🥇', '🥈', '🥉'];

const pct = (v: number | null | undefined) =>
  v === null || v === undefined || !isFinite(v) ? '—' : `${v >= 0 ? '+' : ''}${(v * 100).toFixed(2)}%`;

const tone = (v: number | null | undefined) =>
  v === null || v === undefined
    ? 'text-gray-500 dark:text-gray-400'
    : v >= 0
      ? 'text-green-600 dark:text-green-400'
      : 'text-red-600 dark:text-red-400';

const shortDate = (d: string | null) =>
  d ? new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';

const Card: React.FC<{ card: LeaderboardCard; compact?: boolean }> = ({ card, compact }) => {
  const live = card.live;
  const liveText =
    live.status === 'ok' ? pct(live.return)
      : live.status === 'pending' ? 'Starts next session'
        : 'Updating…';

  return (
    <Link
      to={`/welth-lab/leaderboard/${card.id}`}
      className={`group flex-1 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gradient-to-br from-white to-gray-50 dark:from-dark-300 dark:to-dark-400 ${compact ? 'min-w-[220px] max-w-[300px] p-3 shadow-md' : 'min-w-[280px] sm:min-w-[320px] p-5 shadow-xl'} transition-all duration-300 hover:-translate-y-1 hover:border-primary-300 hover:shadow-2xl dark:hover:border-primary-700`}
    >
      <div className={`${compact ? 'mb-2' : 'mb-3'} flex items-start justify-between gap-3`}>
        <div className="min-w-0">
          <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
            {MEDALS[card.rank - 1] || `#${card.rank}`} Rank {card.rank}
          </div>
          <h3 className={`truncate ${compact ? 'text-sm' : 'text-lg'} font-bold text-gray-900 group-hover:text-primary-600 dark:text-white dark:group-hover:text-primary-400`}>
            {card.strategy_name}
          </h3>
          <p className={`${compact ? 'text-xs' : 'text-sm'} text-gray-500 dark:text-gray-400`}>By {card.owner}</p>
        </div>
      </div>

      <div className={`${compact ? 'mb-2' : 'mb-4'} flex flex-wrap gap-1.5`}>
        {card.symbols.slice(0, 4).map((s) => (
          <span key={s} className="rounded-full bg-primary-50 px-2 py-0.5 text-xs font-medium text-primary-700 dark:bg-primary-900/30 dark:text-primary-300">
            {s.replace(/\.(NS|BO)$/, '')}
          </span>
        ))}
        {card.symbols.length > 4 && (
          <span className="text-xs text-gray-500">+{card.symbols.length - 4}</span>
        )}
      </div>

      <div className={`grid grid-cols-2 ${compact ? 'gap-2' : 'gap-3'}`}>
        <div className={`rounded-lg bg-gray-50 ${compact ? 'p-2' : 'p-3'} dark:bg-gray-800/50`}>
          <div className="text-xs text-gray-500 dark:text-gray-400">Backtested return</div>
          <div className={`${compact ? 'text-base' : 'text-xl'} font-bold tabular-nums ${tone(card.backtest.net_total_return)}`}>
            {pct(card.backtest.net_total_return)}
          </div>
          <div className="text-[11px] text-gray-400">
            {shortDate(card.backtest.start)} – {shortDate(card.backtest.end)}
          </div>
        </div>
        <div className={`rounded-lg bg-gray-50 ${compact ? 'p-2' : 'p-3'} dark:bg-gray-800/50`}>
          <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-500" /> Live since backtest
          </div>
          <div className={`${compact ? 'text-base' : 'text-xl'} font-bold tabular-nums ${live.status === 'ok' ? tone(live.return) : 'text-gray-400 text-sm'}`}>
            {liveText}
          </div>
          <div className="text-[11px] text-gray-400">from {shortDate(live.since)}</div>
        </div>
      </div>

      <div className={`${compact ? 'mt-2 py-1.5 text-xs' : 'mt-4 py-2 text-sm'} flex items-center justify-center gap-1.5 rounded-lg bg-primary-600 font-semibold text-white transition-colors group-hover:bg-primary-700`}>
        <PlayIcon className="h-4 w-4" /> Run this strategy
      </div>
    </Link>
  );
};

const BacktestLeaderboard: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const [data, setData] = useState<LeaderboardResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    const load = () =>
      backtestIndia.leaderboard()
        .then((d) => alive && setData(d))
        .catch(() => alive && setData((prev) => prev ?? { cards: [], market_open: false, refresh_minutes: 60 }))
        .finally(() => alive && setLoading(false));
    load();
    const id = setInterval(load, POLL_MS);
    return () => { alive = false; clearInterval(id); };
  }, []);

  const lastRefresh = data?.cards
    .map((c) => c.live.refreshed_at)
    .filter(Boolean)
    .sort()
    .pop();

  return (
    <section className={compact ? 'mb-2' : 'mb-12'}>
      <div className={`${compact ? 'mb-3' : 'mb-6'} flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between`}>
        <h2 className={`flex items-center gap-2 font-bold text-gray-900 dark:text-white ${compact ? 'text-base sm:text-lg' : 'text-xl sm:text-2xl'}`}>
          <TrophyIcon className={`${compact ? 'h-5 w-5' : 'h-6 w-6'} text-yellow-500`} />
          Backtesting Best Performers
          <span className="rounded-full bg-secondary-600 px-2 py-0.5 text-xs text-white">
            {data?.market_open ? 'Market open · live' : 'Market closed'}
          </span>
        </h2>
        <div className={`text-xs text-gray-500 dark:text-gray-400 ${compact ? '' : 'sm:text-sm'}`}>
          {lastRefresh ? `Live updated ${new Date(lastRefresh).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })} · refreshes hourly in market hours` : 'Refreshes hourly in market hours'}
        </div>
      </div>

      {loading ? (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {[0, 1, 2].map((i) => (
            <div key={i} className={`${compact ? 'h-44 min-w-[220px] max-w-[300px]' : 'h-64 min-w-[280px] sm:min-w-[320px]'} flex-1 animate-pulse rounded-2xl border border-gray-200 bg-gray-100 dark:border-gray-700 dark:bg-dark-400`} />
          ))}
        </div>
      ) : data && data.cards.length > 0 ? (
        <div className={`flex ${compact ? 'gap-3 pb-2' : 'gap-4 pb-4'} overflow-x-auto hide-scrollbar`} style={{ scrollbarWidth: 'none' }}>
          {data.cards.map((c) => <Card key={c.id} card={c} compact={compact} />)}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-gray-300 p-8 text-center dark:border-gray-700">
          <p className="mb-3 text-gray-600 dark:text-gray-300">No ranked strategies yet. Be the first on the leaderboard.</p>
          <Link to="/welth-lab" className="inline-flex rounded-lg bg-primary-600 px-5 py-2 font-semibold text-white hover:bg-primary-700">
            Backtest a strategy
          </Link>
        </div>
      )}
      <p className="mt-2 text-[11px] text-gray-400">
        Past and simulated performance does not guarantee future returns. Not investment advice.
      </p>
    </section>
  );
};

export default BacktestLeaderboard;
