import { Chart } from '@/components/chart'
import { monthly, months, yearDays } from '@/data/energy'

export const metadata = { title: 'Energy, year' }

export default function Year() {
  const sum = (list) => list.reduce((a, b) => a + b, 0)
  const share = Math.round((sum(monthly.made) / sum(monthly.used)) * 100)
  return (
    <>
      <header className="max-w-3xl"><h1 className="display text-4xl font-bold tracking-tight sm:text-5xl">The roof made {share}% of what the house used</h1><p className="mt-3 text-muted">{sum(monthly.made).toLocaleString('en-US')} kWh made and {sum(monthly.used).toLocaleString('en-US')} kWh used since April. From April to September there was power to sell.</p></header>
      <section className="mt-14"><h2 className="display mb-5 text-xl font-bold">Made and used, month by month</h2><Chart type="columns" group label="Power made and used by month, in kilowatt-hours" labels={months} series={[{ name: 'Made', values: monthly.made, color: 'var(--ui-accent)' }, { name: 'Used', values: monthly.used, color: 'var(--ui-primary)' }]} unit="kWh" scaleUnit="number" height="19rem" /></section>
      <section className="mt-14"><h2 className="display text-xl font-bold">Every day on the roof</h2><p className="mt-1 mb-5 text-sm text-muted">Stronger color means more power. The best day was {Math.max(...yearDays)} kWh.</p><Chart type="calendar" label="Power made each day since April" start="2026-04-01" values={yearDays} unit="kWh" word="made" /></section>
    </>
  )
}
