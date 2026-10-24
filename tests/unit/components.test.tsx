import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { IconFolder } from '@/components/ui/icon-folder'
import { HeroScrollDemo } from '@/components/HeroScrollDemo'

describe('M2 Visual UI Kit & Components Live Test', () => {
  it('renders IconFolder component with accessible title and tags', () => {
    const testIcons = [
      { id: '1', title: 'Figma', icon: '/assets/icon1.png' },
      { id: '2', title: 'Higgsfield', icon: '/assets/icon2.png' },
    ];

    render(
      <IconFolder
        title="M2 Sovereign Workspace"
        tags={['Intelligence', 'Governance']}
        icons={testIcons}
      />
    );

    expect(screen.getByText('M2 Sovereign Workspace')).toBeDefined();
    expect(screen.getByText('Intelligence')).toBeDefined();
    expect(screen.getByText('Governance')).toBeDefined();
  });

  it('renders HeroScrollDemo with 3D title structure', () => {
    render(<HeroScrollDemo />);
    expect(screen.getByText(/Unleash the power of/i)).toBeDefined();
    expect(screen.getByText(/Scroll Animations/i)).toBeDefined();
  });
});
