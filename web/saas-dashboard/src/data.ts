export type Customer = {
  id: number
  name: string
  email: string
  plan: 'Starter' | 'Pro' | 'Enterprise'
  mrr: number
  status: 'Active' | 'Trial' | 'Churned'
  country: string
}

const names = ['Acme Co', 'Globex', 'Initech', 'Umbrella', 'Hooli', 'Stark Labs', 'Wayne Corp', 'Wonka', 'Soylent', 'Vandelay', 'Cyberdyne', 'Pied Piper', 'Aperture', 'Tyrell', 'Massive Dynamic', 'Oscorp']
const countries = ['US', 'UK', 'DE', 'TR', 'CA', 'NL', 'FR']
const plans: Customer['plan'][] = ['Starter', 'Pro', 'Enterprise']
const statuses: Customer['status'][] = ['Active', 'Active', 'Active', 'Trial', 'Churned']

// Deterministic pseudo-random so the demo looks the same on every load
let seed = 7
const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280)

export const customers: Customer[] = names.map((n, i) => {
  const plan = plans[Math.floor(rnd() * 3)]
  return {
    id: i + 1,
    name: n,
    email: `billing@${n.toLowerCase().replace(/\s+/g, '')}.com`,
    plan,
    mrr: plan === 'Starter' ? 29 : plan === 'Pro' ? 99 + Math.floor(rnd() * 100) : 499 + Math.floor(rnd() * 500),
    status: statuses[Math.floor(rnd() * statuses.length)],
    country: countries[Math.floor(rnd() * countries.length)],
  }
})

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
export const revenue = months.map((m, i) => ({
  month: m,
  revenue: Math.round(18000 + i * 2400 + rnd() * 3000),
  users: Math.round(400 + i * 85 + rnd() * 60),
}))

export const planMix = [
  { name: 'Starter', value: 540 },
  { name: 'Pro', value: 310 },
  { name: 'Enterprise', value: 62 },
]
