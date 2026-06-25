import './globals.css';
import { AppShell } from '../components/app-shell';
import { ThemeProvider } from '../components/theme-provider';
import { AuthProvider } from '../components/auth-provider';

export const metadata = {
  metadataBase: new URL('https://hire-flow-microservices-project-fro.vercel.app'),
  title: 'HireFlow OS | The Modern Hiring Platform',
  description: 'Streamline your hiring process with AI-powered resume parsing, FAANG-curated mock interviews, and automated candidate tracking. The ultimate operating system for modern hiring.',
  openGraph: {
    title: 'HireFlow OS | The Modern Hiring Platform',
    description: 'Streamline your hiring process with AI-powered resume parsing, FAANG-curated mock interviews, and automated candidate tracking.',
    url: 'https://hire-flow-microservices-project-fro.vercel.app',
    siteName: 'HireFlow OS',
    images: [
      {
        url: '/logo.png',
        width: 1200,
        height: 630,
        alt: 'HireFlow OS Logo',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HireFlow OS | The Modern Hiring Platform',
    description: 'The ultimate operating system for modern hiring with AI resume parsing and mock interviews.',
    images: ['/logo.png'],
  },
  icons: {
    icon: [
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="graphite" data-mode="dark">
      <body>
        <AuthProvider>
          <ThemeProvider>
            <AppShell>{children}</AppShell>
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
