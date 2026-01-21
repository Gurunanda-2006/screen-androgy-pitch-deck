import Head from 'next/head'
import '../styles/globals.css'
import type { AppProps } from 'next/app'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <title>Screen Pitch AI - AI-Powered Pitch Decks</title>
        <link rel="icon" href="/logo.png" />
        <meta name="description" content="Generate professional pitch decks with AI" />
      </Head>
      <Component {...pageProps} />
    </>
  )
}
