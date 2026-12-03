import { render, screen } from '@test-utils';
import { Footer } from './Footer';

describe('Footer', () => {
  it('provides contact and secure external profile links', () => {
    render(<Footer />);
    expect(screen.getByRole('link', { name: /get in touch/i })).toHaveAttribute(
      'href',
      'mailto:varnitskyysvyatoslav@gmail.com'
    );
    for (const name of [/github/i, /linkedin/i]) {
      const link = screen.getByRole('link', { name });
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
  });
});
