import { afterEach, expect, test } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import App from './App.jsx'

afterEach(cleanup)

test('hiển thị lời chào', () => {
  render(<App />)
  expect(screen.getByRole('heading').textContent).toBe('Xin chào Jenkins')
})

test('hiển thị đủ 4 bước của pipeline', () => {
  render(<App />)
  expect(screen.getAllByRole('listitem')).toHaveLength(4)
})

test('bấm Tăng thì số đếm tăng', () => {
  render(<App />)
  fireEvent.click(screen.getByRole('button', { name: 'Tăng' }))
  expect(screen.getByRole('status').textContent).toBe('1')
})

test('bấm Đặt lại thì số đếm về 0', () => {
  render(<App />)
  fireEvent.click(screen.getByRole('button', { name: 'Tăng' }))
  fireEvent.click(screen.getByRole('button', { name: 'Đặt lại' }))
  expect(screen.getByRole('status').textContent).toBe('0')
})
