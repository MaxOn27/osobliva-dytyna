import { useState } from 'react'
import { config } from '../config'
import { money } from '../format'

export default function Donate() {
  const { jarUrl, quickAmounts, defaultAmount } = config
  const [amount, setAmount] = useState(defaultAmount)
  const [custom, setCustom] = useState('')

  const customNum = Number(custom)
  const finalAmount = custom !== '' ? customNum : amount
  const valid = Number.isFinite(finalAmount) && finalAmount >= 1
  // Параметр ?a= підставляє суму у платіжну форму банки.
  const href = valid ? `${jarUrl}?a=${Math.round(finalAmount)}` : jarUrl

  return (
    <section id="donate" className="section container" aria-labelledby="donate-title">
      <div className="card donate">
        <h2 id="donate-title">Зробити внесок</h2>
        <p className="section__text">
          Оберіть суму — і вас буде перенаправлено на безпечну сторінку банки Monobank.
          Будь-яка допомога має значення.
        </p>

        <div className="chips" role="radiogroup" aria-label="Сума внеску">
          {quickAmounts.map((a) => (
            <button
              key={a}
              type="button"
              role="radio"
              aria-checked={custom === '' && amount === a}
              className={'chip' + (custom === '' && amount === a ? ' chip--active' : '')}
              onClick={() => { setAmount(a); setCustom('') }}
            >
              {money(a)}
            </button>
          ))}
        </div>

        <label className="field">
          <span>Інша сума, ₴</span>
          <input
            type="number"
            inputMode="numeric"
            min="1"
            step="1"
            placeholder="Наприклад, 300"
            value={custom}
            onChange={(e) => setCustom(e.target.value)}
          />
        </label>

        <a
          className={'btn btn--primary btn--block' + (valid ? '' : ' btn--disabled')}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-disabled={!valid}
          onClick={(e) => { if (!valid) e.preventDefault() }}
        >
          {valid ? `Підтримати на ${money(Math.round(finalAmount))}` : 'Введіть суму'}
        </a>
        <p className="note">Оплата відбувається на сайті Monobank. Ми не збираємо й не зберігаємо дані карток.</p>
      </div>
    </section>
  )
}
