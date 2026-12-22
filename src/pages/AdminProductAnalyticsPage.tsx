import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';

/* Admin tab: usage of Welth Lab, Market Regime and Welth AI Assistant,
   from the product_events collection (see routes/product_events.py). */

type Row = { _id: any; count?: number; events?: number; people?: number; failures?: number };

interface Summary {
  days: number;
  per_product: { _id: string; events: number; failures: number; logged_in_users: number; visitors: number }[];
  per_event: Row[];
  daily: Row[];
  top_users: { _id: { user_id: string; product: string }; email?: string; plan?: string; count: number; last_seen: string }[];
  devices: Row[];
  browsers: Row[];
  countries: Row[];
  sources: Row[];
  top_errors: Row[];
  top_strategies: Row[];
  top_symbols: Row[];
  top_question_types: Row[];
  visitors_converted: number;
}

interface EventRow {
  _id: string;
  created_at: string;
  product: string;
  event: string;
  email?: string;
  user_id?: string;
  anon_id?: string;
  success?: boolean | null;
  error?: string | null;
  duration_ms?: number | null;
  details?: Record<string, unknown>;
  device?: string;
  browser?: string;
  country?: string;
}

const PRODUCTS: Record<string, { label: string; color: string }> = {
  welth_lab: { label: 'Welth Lab', color: '#10b981' },
  market_regime: { label: 'Market Regime', color: '#6366f1' },
  ai_assistant: { label: 'AI Assistant', color: '#a855f7' },
  site: { label: 'Site (login, pricing, offers)', color: '#f59e0b' },
};
const label = (p: string) => PRODUCTS[p]?.label || p;

const Card: React.FC<{ title: string; children: React.ReactNode; className?: string }> = ({ title, children, className }) => (
  <div className={`rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-dark-300 ${className || ''}`}>
    <h3 className="mb-3 text-sm font-semibold text-gray-700 dark:text-gray-200">{title}</h3>
    {children}
  </div>
);

const MiniTable: React.FC<{ rows: Row[]; name?: (r: Row) => string }> = ({ rows, name }) =>
  rows.length ? (
    <table className="w-full text-sm">
      <tbody>
        {rows.map((r, i) => (
          <tr key={i} className="border-t border-gray-100 dark:border-gray-700/60">
            <td className="py-1.5 pr-2 text-gray-700 dark:text-gray-300">{name ? name(r) : String(r._id ?? '—')}</td>
            <td className="py-1.5 text-right font-semibold text-gray-900 dark:text-white">{r.count}</td>
          </tr>
        ))}
      </tbody>
    </table>
  ) : (
    <p className="text-sm text-gray-500">No data yet</p>
  );

function toCsv(rows: EventRow[]): string {
  const head = ['time_utc', 'product', 'event', 'email', 'user_id', 'anon_id', 'success', 'error', 'duration_ms', 'device', 'browser', 'country', 'details'];
  const esc = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  return [head.join(',')]
    .concat(
      rows.map((r) =>
        [r.created_at, r.product, r.event, r.email, r.user_id, r.anon_id, r.success, r.error, r.duration_ms, r.device, r.browser, r.country, JSON.stringify(r.details || {})]
          .map(esc)
          .join(',')
      )
    )
    .join('\n');
}

const AdminProductAnalyticsPage: React.FC = () => {
  const { isAdmin, isLoading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [days, setDays] = useState(30);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [events, setEvents] = useState<EventRow[]>([]);
  const [productFilter, setProductFilter] = useState('');
  const [eventFilter, setEventFilter] = useState('');
  const [userFilter, setUserFilter] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!authLoading && !isAdmin) navigate('/');
  }, [authLoading, isAdmin, navigate]);

  const loadSummary = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.get('/admin/product-analytics', { params: { days } });
      setSummary(data);
    } catch (e: any) {
      setError(e?.response?.data?.error || e.message || 'Could not load analytics');
    } finally {
      setLoading(false);
    }
  }, [days]);

  const loadEvents = useCallback(async (userOverride?: string) => {
    const user = userOverride ?? userFilter;
    try {
      const { data } = await api.get('/admin/product-analytics/events', {
        params: { days, product: productFilter || undefined, event: eventFilter || undefined, user: user || undefined, limit: 500 },
      });
      setEvents(data.events || []);
    } catch {
      setEvents([]);
    }
  }, [days, productFilter, eventFilter, userFilter]);

  useEffect(() => {
    if (isAdmin) loadSummary();
  }, [isAdmin, loadSummary]);

  useEffect(() => {
    if (isAdmin) loadEvents();
    // user filter applies on Enter / button, not every keystroke
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAdmin, days, productFilter, eventFilter]);

  // Daily chart: one line per product, unique people per day.
  const chart = useMemo(() => {
    const byDay: Record<string, any> = {};
    (summary?.daily || []).forEach((d) => {
      const day = d._id.day;
      byDay[day] = byDay[day] || { day };
      byDay[day][d._id.product] = d.people;
    });
    return Object.values(byDay);
  }, [summary]);

  const eventNames = useMemo(
    () => Array.from(new Set((summary?.per_event || []).map((e) => e._id.event))).sort(),
    [summary]
  );

  const downloadCsv = () => {
    const blob = new Blob([toCsv(events)], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `product_events_last_${days}d.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  if (authLoading || !isAdmin) return null;

  const products = ['welth_lab', 'market_regime', 'ai_assistant', 'site'];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Product Analytics</h1>
          <p className="text-sm text-gray-500">
            Usage of Welth Lab, Market Regime and AI Assistant — logged-in users and visitors. Times in UTC.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {[1, 7, 30, 90, 365].map((d) => (
            <button
              key={d}
              onClick={() => setDays(d)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
                days === d ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
              }`}
            >
              {d === 1 ? 'Today' : d === 365 ? '1 year' : `${d} days`}
            </button>
          ))}
          <button onClick={loadSummary} className="rounded-lg bg-gray-100 px-3 py-1.5 text-sm dark:bg-gray-800">
            {loading ? 'Loading…' : 'Refresh'}
          </button>
        </div>
      </div>

      {error && <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700 dark:bg-red-900/20 dark:text-red-300">{error}</div>}

      {/* Per-product cards */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((p) => {
          const s = summary?.per_product.find((x) => x._id === p);
          return (
            <div key={p} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-dark-300" style={{ borderTop: `3px solid ${PRODUCTS[p].color}` }}>
              <div className="text-sm font-semibold text-gray-600 dark:text-gray-300">{label(p)}</div>
              <div className="mt-1 text-3xl font-bold text-gray-900 dark:text-white">{s?.events ?? 0}</div>
              <div className="text-xs text-gray-500">events</div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
                <div><div className="font-semibold text-gray-900 dark:text-white">{s?.logged_in_users ?? 0}</div>users</div>
                <div><div className="font-semibold text-gray-900 dark:text-white">{s?.visitors ?? 0}</div>visitors</div>
                <div><div className="font-semibold text-red-600">{s?.failures ?? 0}</div>failed</div>
              </div>
            </div>
          );
        })}
      </div>

      <Card title="Unique people per day" className="mb-6">
        {chart.length ? (
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={chart}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
              <XAxis dataKey="day" fontSize={11} />
              <YAxis allowDecimals={false} fontSize={11} />
              <Tooltip />
              <Legend />
              {products.map((p) => (
                <Line key={p} type="monotone" dataKey={p} name={label(p)} stroke={PRODUCTS[p].color} strokeWidth={2} dot={false} />
              ))}
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-sm text-gray-500">No events yet — data starts from the day tracking went live.</p>
        )}
      </Card>

      <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card title="Actions (hit counts)">
          <div className="max-h-80 overflow-y-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-xs text-gray-500">
                <tr><th className="pb-2">Product</th><th>Action</th><th className="text-right">Count</th><th className="text-right">People</th><th className="text-right">Failed</th></tr>
              </thead>
              <tbody>
                {(summary?.per_event || []).map((e, i) => (
                  <tr key={i} className="border-t border-gray-100 dark:border-gray-700/60">
                    <td className="py-1.5 text-gray-600 dark:text-gray-400">{label(e._id.product)}</td>
                    <td className="font-medium text-gray-900 dark:text-white">{e._id.event}</td>
                    <td className="text-right font-semibold">{e.count}</td>
                    <td className="text-right">{e.people}</td>
                    <td className="text-right text-red-600">{e.failures || ''}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card title="Top users">
          <div className="max-h-80 overflow-y-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-xs text-gray-500">
                <tr><th className="pb-2">User</th><th>Product</th><th className="text-right">Actions</th><th className="text-right">Last seen</th></tr>
              </thead>
              <tbody>
                {(summary?.top_users || []).map((u, i) => (
                  <tr key={i} className="cursor-pointer border-t border-gray-100 hover:bg-gray-50 dark:border-gray-700/60 dark:hover:bg-gray-800/50"
                      onClick={() => { const who = u.email || u._id.user_id; setUserFilter(who); loadEvents(who); }}>
                    <td className="py-1.5 text-gray-900 dark:text-white">{u.email || u._id.user_id}<span className="ml-1 text-xs text-gray-500">{u.plan || ''}</span></td>
                    <td className="text-gray-600 dark:text-gray-400">{label(u._id.product)}</td>
                    <td className="text-right font-semibold">{u.count}</td>
                    <td className="text-right text-xs text-gray-500">{new Date(u.last_seen).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-gray-500">
            Visitors who later logged in: <b>{summary?.visitors_converted ?? 0}</b> (their earlier activity is linked to the account).
          </p>
        </Card>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        <Card title="Welth Lab — top strategies"><MiniTable rows={summary?.top_strategies || []} /></Card>
        <Card title="Market Regime — top symbols"><MiniTable rows={summary?.top_symbols || []} /></Card>
        <Card title="AI Assistant — question types"><MiniTable rows={summary?.top_question_types || []} /></Card>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card title="Source (utm)"><MiniTable rows={summary?.sources || []} name={(r) => String(r._id ?? 'direct / unknown')} /></Card>
        <Card title="Country"><MiniTable rows={summary?.countries || []} name={(r) => String(r._id ?? 'unknown')} /></Card>
        <Card title="Device"><MiniTable rows={summary?.devices || []} /></Card>
        <Card title="Browser"><MiniTable rows={summary?.browsers || []} /></Card>
      </div>

      <Card title="Most common errors" className="mb-6">
        <MiniTable rows={summary?.top_errors || []} name={(r) => `${label(r._id.product)}: ${r._id.error || 'unknown'}`} />
      </Card>

      <Card title="Event log">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <select value={productFilter} onChange={(e) => setProductFilter(e.target.value)} className="rounded-lg border border-gray-300 bg-white px-2 py-1.5 text-sm dark:border-gray-600 dark:bg-gray-800">
            <option value="">All products</option>
            {products.map((p) => <option key={p} value={p}>{label(p)}</option>)}
          </select>
          <select value={eventFilter} onChange={(e) => setEventFilter(e.target.value)} className="rounded-lg border border-gray-300 bg-white px-2 py-1.5 text-sm dark:border-gray-600 dark:bg-gray-800">
            <option value="">All actions</option>
            {eventNames.map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
          <input
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') loadEvents(); }}
            placeholder="Email, user ID or visitor ID"
            className="w-64 rounded-lg border border-gray-300 bg-white px-2 py-1.5 text-sm dark:border-gray-600 dark:bg-gray-800"
          />
          <button onClick={() => loadEvents()} className="rounded-lg bg-primary-600 px-3 py-1.5 text-sm text-white">Search</button>
          {userFilter && <button onClick={() => { setUserFilter(''); loadEvents(''); }} className="text-sm text-gray-500 underline">Clear</button>}
          <button onClick={downloadCsv} disabled={!events.length} className="ml-auto rounded-lg bg-gray-100 px-3 py-1.5 text-sm disabled:opacity-50 dark:bg-gray-800">
            Download CSV ({events.length})
          </button>
        </div>
        <div className="max-h-[32rem] overflow-auto">
          <table className="w-full text-xs">
            <thead className="sticky top-0 bg-white text-left text-gray-500 dark:bg-dark-300">
              <tr><th className="py-2">Time (UTC)</th><th>Product</th><th>Action</th><th>Who</th><th>Result</th><th>Details</th><th>Device</th></tr>
            </thead>
            <tbody>
              {events.map((e) => (
                <tr key={e._id} className="border-t border-gray-100 align-top dark:border-gray-700/60">
                  <td className="whitespace-nowrap py-1.5 pr-2">{e.created_at.replace('T', ' ').slice(0, 19)}</td>
                  <td className="pr-2">{label(e.product)}</td>
                  <td className="pr-2 font-medium">{e.event}</td>
                  <td className="pr-2">{e.email || (e.user_id ? e.user_id : <span className="text-gray-500">visitor {e.anon_id?.slice(0, 8)}</span>)}</td>
                  <td className="whitespace-nowrap pr-2">
                    {e.success === true && <span className="text-emerald-600">ok</span>}
                    {e.success === false && <span className="text-red-600" title={e.error || ''}>failed</span>}
                    {e.duration_ms != null && <span className="ml-1 text-gray-500">{(e.duration_ms / 1000).toFixed(1)}s</span>}
                  </td>
                  <td className="max-w-md truncate pr-2 text-gray-600 dark:text-gray-400" title={JSON.stringify(e.details)}>
                    {Object.entries(e.details || {}).filter(([, v]) => v != null && v !== '').map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(' ') : v}`).join(' · ')}
                  </td>
                  <td className="whitespace-nowrap text-gray-500">{[e.device, e.country].filter(Boolean).join(' · ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {!events.length && <p className="py-4 text-sm text-gray-500">No events for these filters.</p>}
        </div>
      </Card>
    </div>
  );
};

export default AdminProductAnalyticsPage;
