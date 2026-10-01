"use client"
import {  Footer,Navbar2 } from '../components'
import './globals.css'
import './custom.css'
import './bootstrap.min.css'
import './bs-select.css'
import './slick.css'
import { Special_Elite } from 'next/font/google'
import { CartProvider } from './context/CartContext';
import { BooleanProvider } from './context/CartBoolContext'; 
import GifLoader from '../components/GifLoader'
import Offer from '../components/Offer'
import WhatsAppIcon from '../components/WhatsAppIcon';  
import MobileMusicButton from '../components/MobileMusicButton';  
import { GoogleAnalytics } from '@next/third-parties/google'
import { MusicProvider } from "./context/MusicContext";


// Self-hosted at build time: no render-blocking request to Google Fonts.
// globals.css uses it through var(--font-special-elite).
const specialElite = Special_Elite({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-special-elite',
})

// The splash (GifLoader) plays on the first page of a visit only.
const splashOncePerSession =
  "try{if(sessionStorage.getItem('sdi-splash'))document.documentElement.setAttribute('data-splash','off');else sessionStorage.setItem('sdi-splash','1')}catch(e){}"



export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {

 

  return (
    <html className={`no-js no-touch supports-no-cookies ${specialElite.variable}`} lang="en" suppressHydrationWarning>
    {/* a real <head>: <script>/<link rel="stylesheet"> directly under <html> broke hydration,
        making React re-render every page from scratch in the browser */}
    <head>
  <script dangerouslySetInnerHTML={{ __html: splashOncePerSession }} />
  <meta content="text/html; charset=utf-8" httpEquiv="Content-Type" />
  <meta content="en" httpEquiv="Content-Language" />
  <meta content="IE=edge" httpEquiv="X-UA-Compatible" />
  <meta
    content="width=device-width, initial-scale=1, maximum-scale=1"
    name="viewport"
  />
  <meta content="max-image-preview:large" name="robots" />
  <title>
    SCENTO D’ITALIA
  </title>
  <meta
    content="At SCENTO D’ITALIA, we're reshaping the way businesses connect."
    name="description" 
  />
  <meta content="SCENTO D’ITALIA" name="keywords" property="SCENTO D’ITALIAbynature, SCENTO D’ITALIA, men, women" />
  <meta
    content="SCENTO D’ITALIA"
    name=""
    property="og:title"
  />
  <meta
    content="https://scentodiitalia.com/"
    name=""
    property="og:url"
  />
  <meta content="website" name="" property="og:type" />
  <meta
    content="At SCENTO D’ITALIA, we're reshaping the way businesses connect."
    name=""
    property="og:description"
  />
  <meta
    content="https://res.cloudinary.com/dciku5di2/image/upload/v1753718560/94b6bc93-0c59-4c46-adc0-520d3918adae_zsrbvx.jpg"
    name=""
    property="og:image"
  />
   
  <link
    href="https://res.cloudinary.com/dciku5di2/image/upload/v1753718560/94b6bc93-0c59-4c46-adc0-520d3918adae_zsrbvx.jpg"
    rel="apple-touch-icon"
    sizes="180x180"
  />
  <link
    href="https://res.cloudinary.com/dciku5di2/image/upload/f_png,c_limit,w_64/v1753718560/94b6bc93-0c59-4c46-adc0-520d3918adae_zsrbvx.jpg"
    rel="icon"
    sizes="32x32"
  />
  <link
    href="https://res.cloudinary.com/dciku5di2/image/upload/f_png,c_limit,w_32/v1753718560/94b6bc93-0c59-4c46-adc0-520d3918adae_zsrbvx.jpg"
    rel="icon"
    sizes="16x16"
  />

  <meta content="#ffffff" name="msapplication-TileColor" />
  <meta content="#ffffff" name="theme-color" />
  {/* every image on the site is served from Cloudinary */}
  <link href="https://res.cloudinary.com" rel="preconnect" />

  <link
    rel="stylesheet"
    href="/css/style-4109db2b.css"
  />




</head>

      <body>
 <MusicProvider> 
      <Offer /> 
      <GifLoader />
<MobileMusicButton  />
        
        <BooleanProvider>
        <CartProvider>
          <Navbar2 />
          <WhatsAppIcon />
          {/* <GoogleAnalytics gaId="" /> */}
           
          {children} 
          
          <Footer />
        </CartProvider>
        </BooleanProvider>
        </MusicProvider>
      </body>
    </html>
  )
}
