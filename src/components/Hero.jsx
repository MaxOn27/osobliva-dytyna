import { config } from '../config'

export default function Hero() {
  return (
    <header className="hero">
      <div className="container hero__inner">
        <p className="eyebrow">Благодійний збір · {config.city}</p>
        <h1>Тиша, у якій дитині легше розвиватися</h1>
        <p className="hero__lead">
          Допоможіть придбати акустичну кабіну для{' '}
          <strong>{config.centerName}</strong>.
        </p>
        <a className="btn btn--primary" href="#donate">Підтримати збір</a>
      </div>
    </header>
  )
}
