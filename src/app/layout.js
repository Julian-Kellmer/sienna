import { Inter } from 'next/font/google'
import './globals.css'
import Header from './components/Header'
import Footer from './components/Footer'
import LoadingPage from './sections/LoadingPage'
import AttributionTracker from './components/AttributionTracker'
import StructuredData from './components/StructuredData'
import OrigenModal from './components/OrigenModal'
import {
  PLAZO_FABRICACION,
  PLAZO_MONTAJE,
  PROYECTOS_TEXTO,
  SITE_NAME,
  SITE_URL,
} from './utils/site'

const inter = Inter({ 
  variable: '--font-inter',
  subsets: ['latin'],
})

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Casas modulares en Argentina | Sienna Modular',
    template: '%s | Sienna Modular',
  },
  description: `Diseñamos y fabricamos casas modulares premium en nuestra planta y las instalamos en todo el país: ${PROYECTOS_TEXTO}. Fabricación en ${PLAZO_FABRICACION}, montaje en obra en ${PLAZO_MONTAJE} y precio cerrado desde la firma.`,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    siteName: SITE_NAME,
    url: SITE_URL,
  },
  icons: { icon: './LogoConFondo.svg' },
}

export default function RootLayout({ children }) {
  return (
    <html lang='es'>
      <link
        rel='icon'
        href='/favicon.ico'
        type='image/<generated>'
        sizes='<generated>'
      />
      <body className={` ${inter.variable}  antialiased relative `}>
        <StructuredData />
        <AttributionTracker />
        <Header />
        {children}
        <Footer />
        <OrigenModal />
      </body>
    </html>
  )
}
