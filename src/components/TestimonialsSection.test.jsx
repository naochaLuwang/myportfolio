import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import TestimonialsSection from './TestimonialsSection';

describe('TestimonialsSection', () => {
  it('renders the first testimonial initially', () => {
    render(<TestimonialsSection />);
    expect(screen.getByText(/Working with Somojit was an absolute pleasure/i)).toBeInTheDocument();
    expect(screen.getByText(/Rajesh Kumar/i)).toBeInTheDocument();
  });

  it('changes testimonial when clicking the next button', async () => {
    render(<TestimonialsSection />);
    const nextButton = screen.getByLabelText(/Next/i);
    
    fireEvent.click(nextButton);
    
    // Should show the second testimonial
    expect(await screen.findByText(/He has a rare combination of deep technical skills/i)).toBeInTheDocument();
    expect(await screen.findByText(/Priya Sharma/i)).toBeInTheDocument();
  });

  it('changes testimonial when clicking a dot', async () => {
    render(<TestimonialsSection />);
    const dots = screen.getAllByRole('button', { name: /Testimonial/i });
    
    // Click the third dot
    fireEvent.click(dots[2]);
    
    expect(await screen.findByText(/Fast, reliable, and incredibly detail-oriented/i)).toBeInTheDocument();
    expect(await screen.findByText(/Alex Chen/i)).toBeInTheDocument();
  });
});
