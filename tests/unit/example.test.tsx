import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'

function ExampleComponent() {
  return <div><h1>M2 Sovereign Engine</h1><p>Testing live</p></div>
}

describe('M2 Creative Website - Live Test', () => {
  it('renders the component correctly', () => {
    render(<ExampleComponent />)
    expect(screen.getByText('M2 Sovereign Engine')).toBeDefined()
    expect(screen.getByText('Testing live')).toBeDefined()
  })
})
