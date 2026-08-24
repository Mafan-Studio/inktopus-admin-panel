import React from 'react'
import ReactDOM from 'react-dom/client'
import { Global, css } from '@emotion/react'
import { MantineProvider } from '@mantine/core'
import '@mantine/core/styles.css'
import '@mantine/charts/styles.css'
import 'tabulify/dist/index.esm.css'
import App from './App'

const globalStyles = css`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    font-family:
      'Inter',
      -apple-system,
      BlinkMacSystemFont,
      'Segoe UI',
      Roboto,
      sans-serif;
    background-color: #ffffff;
    color: #1a1a2e;
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  a {
    text-decoration: none;
    color: inherit;
  }

  button {
    cursor: pointer;
    border: none;
    outline: none;
    font-family: inherit;
  }

  input,
  select {
    font-family: inherit;
    outline: none;
  }

  /* tabulify overrides to match the Inktopus pink/navy palette */
  .tabulify-head tr th {
    background: #fafafa;
    color: #aaa;
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.8px;
  }

  .tabulify-body tr:hover {
    background: rgba(242, 140, 183, 0.04);
  }

  .tabulify-pagination button.active {
    border-color: #f28cb7;
    color: #f28cb7;
  }

  .tabulify-loader {
    border-color: #f28cb7;
    border-bottom-color: transparent;
  }
`

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Global styles={globalStyles} />
    <MantineProvider>
      <App />
    </MantineProvider>
  </React.StrictMode>
)
