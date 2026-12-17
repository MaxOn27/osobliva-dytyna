import { QRCodeSVG } from 'qrcode.react'
import { config } from '../config'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <h3>{config.centerName}</h3>
          <p>{config.address}</p>
          <p className="footer__small">
            Після завершення збору ми опублікуємо звіт про використання коштів.
          </p>
        </div>
        <figure className="qr">
          <QRCodeSVG value={config.jarUrl} size={120} bgColor="#ffffff" fgColor="#1f3f3c" marginSize={2} />
          <figcaption>Скануйте, щоб відкрити банку</figcaption>
        </figure>
      </div>
    </footer>
  )
}
