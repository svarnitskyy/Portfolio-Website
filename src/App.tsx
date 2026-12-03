import '@mantine/core/styles.css';
import '@fontsource/geist-sans';

import { MantineProvider } from '@mantine/core';
import { Router } from './Router';

import './styles.css';

export default function App() {
  return (
    <MantineProvider forceColorScheme="dark">
      <Router />
    </MantineProvider>
  );
}
