import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { LockClosedIcon, PlayIcon } from '@heroicons/react/24/outline';
import { useAuth } from '../contexts/AuthContext';
import AuthRequiredModal from '../components/AuthRequiredModal';
import { ResultsView } from '../components/backtestIndia/ResultsView';
import { usePageMeta } from '../hooks/usePageMeta';
import { backtestIndiaService as backtestIndia, BacktestReport, LeaderboardCard } from '../services/backtestIndia';
import { track } from '../services/tracking';

/**
 * Run-only view of a leaderboard strategy. The visitor can run it up to
 * today and see the results; the strategy's settings stay on the server.
 */
const LeaderboardRunPage: React.FC = () => {
  const { id = '' } = useParams<{ id: string }>();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [card, setCard] = useState<LeaderboardCard | null>(null);
  const [report, setReport] = useState<BacktestReport | null>(null);
  const [running, setRunning] = useState(false);
  const [error, setError] = useState('');
  const [showLogin, setShowLogin] = useState(false);

  usePageMeta({
    title: `${card?.strategy_name || 'Leaderboard strategy'} – Welth Lab | WelthWest`,
    description: 'Run a top-performing community backtesting strategy on Welth Lab.',
  });

  useEffect(() => {
    track('welth_lab', 'leaderboard_open', { details: { leaderboard_id: id } });
  }, [id]);

  useEffect(() => {
    backtestIndia.leaderboard()
      .then((d) => setCard(d.cards.find((c) => c.id === id) || null))
      .catch(() => setCard(null));
  }, [id]);

  const run = async () => {
    const details = { leaderboard_id: id, strategy: card?.strategy_name, symbols: card?.symbols };
    if (!isAuthenticated) {
      track('welth_lab', 'leaderboard_run_blocked', { details: { ...details, reason: 'login_required' } });
      setShowLogin(true);
      return;
    }
    setRunning(true);
    setError('');
    const started = performance.now();
    try {
      const rep = await backtestIndia.runLeaderboard(id);
      track('welth_lab', 'leaderboard_run', {
        success: true,
        duration_ms: Math.round(performance.now() - started),
        details: { ...details, net_cagr: rep?.headline?.net_cagr, trades: rep?.headline?.total_trades },
      });
      setReport(rep);
    } catch (e: any) {
      track('welth_lab', 'leaderboard_run', {
        success: false,
        error: `${e?.status || ''} ${e?.message || 'failed'}`.trim(),
        duration_ms: Math.round(performance.now() - started),
        details,
      });
      if (e?.status === 401) setShowLogin(true);
      else setError(e?.message || 'The strategy could not be run.');
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <button
        type="button"
        onClick={() => (window.history.length > 1 ? navigate(-1) : navigate('/welth-lab'))}
        className="text-sm text-primary-600 hover:underline"
      >
        ← Back to leaderboard
      </button>

      <div className="mt-4 mb-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-lg dark:border-gray-700 dark:bg-dark-300">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          {card?.strategy_name || 'Leaderboard strategy'}
        </h1>
        {card && (
          <p className="mt-1 text-gray-600 dark:text-gray-300">
            By {card.owner} · {card.symbols.map((s) => s.replace(/\.(NS|BO)$/, '')).join(', ')}
          </p>
        )}
        <div className="mt-4 flex items-start gap-2 rounded-lg bg-gray-50 p-3 text-sm text-gray-600 dark:bg-gray-800/50 dark:text-gray-300">
          <LockClosedIcon className="mt-0.5 h-4 w-4 shrink-0" />
          The strategy's settings are private to its creator. You can run it on the same
          symbols up to today and see the full results.
        </div>
        <button
          onClick={run}
          disabled={running || (!card && !report)}
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-primary-600 px-6 py-3 font-semibold text-white hover:bg-primary-700 disabled:opacity-60"
        >
          <PlayIcon className="h-5 w-5" />
          {running ? 'Running… this can take a minute' : report ? 'Run again' : 'Run this strategy'}
        </button>
        {!card && !report && (
          <p className="mt-3 text-sm text-gray-500">This strategy is not on the leaderboard right now.</p>
        )}
        {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
      </div>

      {report && <ResultsView report={report} />}

      <AuthRequiredModal
        isOpen={showLogin}
        onClose={() => setShowLogin(false)}
        featureName="Welth Lab"
        redirectPath={`/welth-lab/leaderboard/${id}`}
      />
    </div>
  );
};

export default LeaderboardRunPage;
