import { useState } from 'react'

const commit = import.meta.env.VITE_COMMIT || 'dev'

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <main style={{ fontFamily: 'sans-serif', textAlign: 'center', marginTop: 80 }}>
      <h1>Xin chào Jenkins</h1>
      <button onClick={() => setCount(count + 1)}>Đã bấm {count} lần</button>
      <p>Phiên bản: {commit}</p>
    </main>
  )
}
