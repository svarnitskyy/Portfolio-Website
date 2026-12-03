import { render, screen } from '@test-utils';
import { ErrorPage } from './Error.page.';

describe('ErrorPage', () => {
  it('explains that the page is missing and links back to the app', () => {
    render(<ErrorPage />);
    expect(screen.getByText('404 / PAGE NOT FOUND')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /back to home/i })).toHaveAttribute(
      'href',
      import.meta.env.BASE_URL
    );
  });
});
