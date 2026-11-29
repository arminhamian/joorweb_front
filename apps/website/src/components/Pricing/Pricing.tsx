import './Pricing.css'
import { Badge, Switch } from '@joorweb/shared-ui'
import { useEffect, useState } from 'react'
import { plans } from '../../content/landing-document'
import { moneyThousands } from '../../landing/format'
import { bindTilt } from '../../landing/tilt'

export function Pricing() {
  const [yearly, setYearly] = useState(false)

  useEffect(() => {
    bindTilt(document.getElementById('plans') ?? document)
  }, [yearly])

  return (
    <section className="sec" id="pricing">
      <div className="wrap">
        <h2 className="ttl rv">تعرفه به <span className="grad">اندازهٔ کسب‌وکارت</span></h2>
        <div className="tog rv">
          <span>ماهانه</span>
          <Switch label="تغییر دوره" checked={yearly} onCheckedChange={setYearly} />
          <span>سالانه <Badge>۲ ماه رایگان</Badge></span>
        </div>
        <div className="plans j5-plans" id="plans">
          {plans.map((plan) => (
            <div key={plan.name} className={plan.hot ? 'plan tilt hot' : 'plan tilt'}>
              {plan.hot ? <Badge>پیشنهاد ما</Badge> : null}
              <h4>{plan.name}</h4>
              <small>{plan.desc}</small>
              <div className="price">
                <b>{moneyThousands(yearly ? plan.price * 10 : plan.price)}</b>
                <span>تومان / {yearly ? 'سال' : 'ماه'}</span>
              </div>
              <ul>
                {plan.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
              <a className={plan.hot ? 'btn neon' : 'btn glass'} href="#cta">انتخاب پلن</a>
            </div>
          ))}
        </div>
        <small className="x-sample" style={{ textAlign: 'center' }}>قیمت‌ها نمونه هستند.</small>
      </div>
    </section>
  )
}
