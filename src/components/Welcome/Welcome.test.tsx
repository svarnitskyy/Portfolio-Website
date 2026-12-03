import { render, screen, within } from '@test-utils';
import { HomePage } from '@/pages/Home.page';

describe('portfolio home page', () => {
  it('introduces Svyatoslav and reflects his résumé', () => {
    render(<HomePage />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Hi, I’m Svyatoslav.');
    expect(screen.getByRole('heading', { name: /about me/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /experience & education/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /technical skills/i })).toBeInTheDocument();
    const currentRole = screen.getByRole('heading', { name: 'Avantor' }).closest('article');
    expect(currentRole).not.toBeNull();
    expect(within(currentRole as HTMLElement).getByText('Software Engineer')).toBeInTheDocument();
    expect(within(currentRole as HTMLElement).queryByRole('list')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'HEBSE' })).toBeInTheDocument();
    expect(screen.getByText('Flutter')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Svyatoslav Varnitskyy' })).toHaveAttribute(
      'src',
      expect.stringContaining('Images/self.JPG')
    );
  });

  it('links navigation and calls to action to their destinations', () => {
    render(<HomePage />);
    const nav = screen.getByRole('navigation', { name: 'Main navigation' });
    expect(within(nav).getByRole('link', { name: 'About' })).toHaveAttribute('href', '#aboutme');
    expect(within(nav).getByRole('link', { name: 'Experience' })).toHaveAttribute(
      'href',
      '#experience'
    );
    expect(within(nav).getByRole('link', { name: 'Skills' })).toHaveAttribute('href', '#skills');
    expect(screen.getByRole('link', { name: /more about me/i })).toHaveAttribute(
      'href',
      '#aboutme'
    );
    expect(screen.getByRole('link', { name: /say hello/i })).toHaveAttribute(
      'href',
      'mailto:varnitskyysvyatoslav@gmail.com'
    );
    expect(screen.getByRole('link', { name: /skip to content/i })).toHaveAttribute('href', '#main');
    expect(document.querySelector('main')).toHaveAttribute('id', 'main');
  });
});
