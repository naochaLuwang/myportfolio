import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import HeroSection from './HeroSection';

describe('HeroSection', () => {
  it('renders the redesigned headline and value proposition', () => {
    render(
      <MemoryRouter>
        <HeroSection />
      </MemoryRouter>
    );
    const title = screen.getByRole('heading', { level: 1 });
    expect(title).toHaveTextContent(/We design and ship apps people keep/i);
    expect(screen.getByText(/Luwang Tech builds fast websites/i)).toBeInTheDocument();
  });

  it('renders the primary actions and featured app switcher', () => {
    render(
      <MemoryRouter>
        <HeroSection />
      </MemoryRouter>
    );
    expect(screen.getByRole('link', { name: /Start a project/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /See pricing/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /The Makeup Store/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Daciana/i })).toBeInTheDocument();
  });
});
