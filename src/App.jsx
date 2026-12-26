import { useState } from 'react'
import './App.css'

const commit = import.meta.env.VITE_COMMIT || 'dev'

const steps = [
  { name: 'Push', detail: 'Đưa code lên GitHub' },
  { name: 'Test', detail: 'Chạy npm test' },
  { name: 'Build', detail: 'Tạo thư mục dist' },
  { name: 'Deploy', detail: 'Chạy bằng nginx' },
]

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="page">
      <header>
        <h1>Xin chào Jenkins</h1>
        <p className="lead">Trang này được Jenkins tự động test, build và deploy sau mỗi lần push.</p>
      </header>

      <ol className="steps" aria-label="Các bước của pipeline">
        {steps.map((step) => (
          <li key={step.name}>
            <strong>{step.name}</strong>
            <span>{step.detail}</span>
          </li>
        ))}
      </ol>

      <section className="counter" aria-label="Bộ đếm">
        <output>{count}</output>
        <div className="actions">
          <button className="primary" onClick={() => setCount(count + 1)}>
            Tăng
          </button>
          <button onClick={() => setCount(0)} disabled={count === 0}>
            Đặt lại
          </button>
        </div>
      </section>

      <footer>
        Phiên bản <code>{commit}</code>
      </footer>
    </main>
  )
}
