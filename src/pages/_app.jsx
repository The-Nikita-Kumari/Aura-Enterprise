// src/pages/_app.jsx
import AppShell from '../components/layout/AppShell';
import '../styles/globals.css';

export default function App({ Component, pageProps }) {
  return (
    <AppShell>
      <Component {...pageProps} />
    </AppShell>
  );
}
