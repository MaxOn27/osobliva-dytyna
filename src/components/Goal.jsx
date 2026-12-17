import { config } from '../config'
import { money, daysLeft, pluralDays } from '../format'
import { useRaised } from '../useRaised'

export default function Goal() {
  const { goal, deadline } = config
  const raised = useRaised()
  const pct = Math.min(100, Math.round((raised / goal) * 100))
  const pctLabel = raised > 0 && pct < 1 ? '<1%' : `${pct}%`
  const days = daysLeft(deadline)
  const date = new Date(deadline).toLocaleDateString('uk-UA', { day: 'numeric', month: 'long' })

  return (
    <section className="section container" aria-labelledby="goal-title">
      <h2 id="goal-title">Наша мета — акустична кабіна</h2>
      <p className="section__text">
        Для дітей з особливими потребами шум і зайві подразники можуть ставати перешкодою
        в навчанні та відновленні. Акустична кабіна — це окремий тихий простір для
        занять і діагностики, де дитині легше зосередитися.
      </p>

      <div className="card goal">
        <div className="goal__numbers">
          <div>
            <span className="goal__label">Зібрано</span>
            <span className="goal__value">{money(raised)}</span>
          </div>
          <div className="goal__right">
            <span className="goal__label">Потрібно</span>
            <span className="goal__value">{money(goal)}</span>
          </div>
        </div>
        <div
          className="bar"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={goal}
          aria-valuenow={raised}
          aria-label="Прогрес збору"
        >
          <div className="bar__fill" style={{ width: `${pct}%` }} />
        </div>
        <p className="goal__meta">
          {pctLabel} від мети ·{' '}
          {days > 0
            ? `до ${date} залишилось ${days} ${pluralDays(days)}`
            : `збір до ${date} завершено`}
        </p>
      </div>
    </section>
  )
}
