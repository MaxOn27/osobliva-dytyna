import { config } from '../config'
import { money } from '../format'

export default function Tip() {
  const date = new Date(config.deadline).toLocaleDateString('uk-UA', { day: 'numeric', month: 'long' })
  return (
    <section className="section container">
      <aside className="tip" role="note">
        <span className="tip__icon" aria-hidden="true">💡</span>
        <div>
          <strong>Як буде використано кошти</strong>
          <p>
            Ми збираємо {money(config.goal)} на акустичну кабіну до {date}. Якщо
            до цієї дати потрібну суму зібрати не вдасться, усі зібрані кошти
            підуть на новорічні подарунки для дітей центру. Ваш внесок у будь-якому
            разі дійде до дітей.
          </p>
        </div>
      </aside>
    </section>
  )
}
