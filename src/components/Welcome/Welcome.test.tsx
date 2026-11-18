import { render, screen } from '@test-utils';
import { Welcome } from './Welcome';

vi.mock('react-simple-typewriter', () => ({
  useTypewriter: () => [
    'Hey! My name is Svyatoslav but you can call me Svet. I am a software engineer.',
  ],
}));

vi.mock('../Background/SwirlBackground', () => ({
  default: ({ children }: { children: React.ReactNode }) => children,
}));

describe('Welcome component', () => {
  it('introduces Svyatoslav', () => {
    render(<Welcome />);
    expect(screen.getByRole('heading')).toHaveTextContent(
      'Hey! My name is Svyatoslav but you can call me Svet. I am a software engineer.'
    );
  });
});
