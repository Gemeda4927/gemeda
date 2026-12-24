import Head from '@/components/Head'
import { steps } from '@/lib/data'

export default function Process() {
  return (
    <section id="process">
      <div className="container">
        <Head title="How an idea becomes a release." />
        <ol className="steps reveal">
          {steps.map((s, i) => (
            <li key={s.title}>
              <span className="step-num" aria-hidden>
                {i + 1}
              </span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <small>{s.out}</small>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
