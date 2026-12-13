import { useMemo, useState } from 'react'
import {
  Area, AreaChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts'
import { DollarSign, Moon, Search, Sun, TrendingUp, UserMinus, Users } from 'lucide-react'
import { customers, planMix, revenue } from './data'

const COLORS = ['#6366f1', '#22d3ee', '#f59e0b']
const money = (n: number) => '$' + n.toLocaleString('en-US')

export default function App() {
  const [dark, setDark] = useState(true)
  const [q, setQ] = useState('')
  const [plan, setPlan] = useState('All')
  const [sort, setSort] = useState<'mrr' | 'name'>('mrr')

  const rows = useMemo(
    () =>
      customers
        .filter((c) => (plan === 'All' || c.plan === plan) && c.name.toLowerCase().includes(q.toLowerCase()))
        .sort((a, b) => (sort === 'mrr' ? b.mrr - a.mrr : a.name.localeCompare(b.name))),
    [q, plan, sort],
  )

  const last = revenue[revenue.length - 1]
  const prev = revenue[revenue.length - 2]
  const growth = (((last.revenue - prev.revenue) / prev.revenue) * 100).toFixed(1)
  const churned = customers.filter((c) => c.status === 'Churned').length

  return (
    <div className={dark ? 'app dark' : 'app'}>
      <header>
        <div>
          <h1>Pulse Analytics</h1>
          <p>SaaS revenue &amp; customer overview — demo data</p>
        </div>
        <button className="icon" aria-label="Toggle theme" onClick={() => setDark(!dark)}>
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </header>

      <section className="kpis">
        <Kpi icon={<DollarSign />} label="Monthly revenue" value={money(last.revenue)} hint={`+${growth}% vs last month`} />
        <Kpi icon={<Users />} label="Active users" value={last.users.toLocaleString()} hint="+8.2% this month" />
        <Kpi icon={<TrendingUp />} label="ARR" value={money(last.revenue * 12)} hint="Annual run rate" />
        <Kpi icon={<UserMinus />} label="Churned accounts" value={String(churned)} hint="Needs follow-up" />
      </section>

      <section className="charts">
        <div className="card wide">
          <h2>Revenue trend</h2>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={revenue}>
              <defs>
                <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.5} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#8884" />
              <XAxis dataKey="month" stroke="#888" />
              <YAxis stroke="#888" tickFormatter={(v) => `$${v / 1000}k`} />
              <Tooltip formatter={(v) => money(Number(v))} />
              <Area type="monotone" dataKey="revenue" stroke="#6366f1" fill="url(#g)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <h2>Plan mix</h2>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={planMix} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} label>
                {planMix.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="card">
        <div className="toolbar">
          <h2>Customers</h2>
          <div className="controls">
            <label className="search">
              <Search size={16} />
              <input placeholder="Search customers…" value={q} onChange={(e) => setQ(e.target.value)} />
            </label>
            <select value={plan} onChange={(e) => setPlan(e.target.value)}>
              {['All', 'Starter', 'Pro', 'Enterprise'].map((p) => <option key={p}>{p}</option>)}
            </select>
            <select value={sort} onChange={(e) => setSort(e.target.value as 'mrr' | 'name')}>
              <option value="mrr">Sort: MRR</option>
              <option value="name">Sort: Name</option>
            </select>
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Customer</th><th>Plan</th><th>MRR</th><th>Country</th><th>Status</th></tr>
            </thead>
            <tbody>
              {rows.map((c) => (
                <tr key={c.id}>
                  <td><strong>{c.name}</strong><small>{c.email}</small></td>
                  <td>{c.plan}</td>
                  <td>{money(c.mrr)}</td>
                  <td>{c.country}</td>
                  <td><span className={`pill ${c.status.toLowerCase()}`}>{c.status}</span></td>
                </tr>
              ))}
              {rows.length === 0 && <tr><td colSpan={5} className="empty">No customers match your filters.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

function Kpi({ icon, label, value, hint }: { icon: React.ReactNode; label: string; value: string; hint: string }) {
  return (
    <div className="card kpi">
      <div className="kpi-icon">{icon}</div>
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
        <small>{hint}</small>
      </div>
    </div>
  )
}
