import { afterEach, expect, test } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import App from './App.jsx'

afterEach(cleanup)

test('hiển thị lời chào', () => {
  render(<App />)
  expect(screen.getByRole('heading').textContent).toBe('Xin chào Jenkins')
})

test('bấm nút thì tăng số đếm', () => {
  render(<App />)
  const button = screen.getByRole('button')
  fireEvent.click(button)
  expect(button.textContent).toBe('Đã bấm 1 lần')
})
