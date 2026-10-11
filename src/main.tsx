import React from 'react'
import ReactDOM from 'react-dom/client'
import { Global, css } from '@emotion/react'
import { MantineProvider, createTheme } from '@mantine/core'
import '@mantine/core/styles.css'
import '@mantine/charts/styles.css'
import 'tabulify/dist/index.esm.css'
import App from './App'

const mantineTheme = createTheme({
  primaryColor: 'inktopus',
  primaryShade: 6,
  colors: {
    // Inktopus Purple #7130c9 at index 6; index 1 is Light Purple #e9ddfb.
    inktopus: [
      '#f5f0fd',
      '#e9ddfb',
      '#d4bff6',
      '#bc9cf0',
      '#a57be9',
      '#8b55df',
      '#7130c9',
      '#5e24ad',
      '#4c1d8c',
      '#3a166b',
    ],
  },
  fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
})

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
    color: #17182b;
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

  /* tabulify overrides to match the Inktopus purple/navy palette */
  .tabulify-head tr th {
    background: #f9f8fc;
    color: #aaa;
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.8px;
  }

  .tabulify-body tr:hover {
    background: rgba(113, 48, 201, 0.04);
  }

  .tabulify-pagination button.active {
    border-color: #7130c9;
    color: #7130c9;
  }

  .tabulify-loader {
    border-color: #7130c9;
    border-bottom-color: transparent;
  }
`

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Global styles={globalStyles} />
    <MantineProvider theme={mantineTheme}>
      <App />
    </MantineProvider>
  </React.StrictMode>
)
