import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from './App'

describe('App', () => {
  it('renders ProConnect brand', () => {
    render(<App />)
    expect(screen.getByText('ProConnect')).toBeInTheDocument()
  })

  it('renders navigation menu', () => {
    render(<App />)
    expect(screen.getAllByText('Feed')).toHaveLength(2) // Desktop and mobile
    expect(screen.getAllByText('Jobs')).toHaveLength(2)
    expect(screen.getAllByText('Messages')).toHaveLength(2)
    expect(screen.getAllByText('Network')).toHaveLength(2)
  })
})