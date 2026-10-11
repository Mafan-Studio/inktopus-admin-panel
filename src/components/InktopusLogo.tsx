import styled from '@emotion/styled'
import React from 'react'

// Wordmark artwork lives in public/brand (copied from inktopus-assets/logo.svg and white-logo.svg).
const SOURCES = {
  primary: '/brand/logo.svg',
  secondary: '/brand/logo-white.svg',
}

const HEIGHTS = {
  sm: 30,
  md: 38,
  lg: 52,
}

const Image = styled.img`
  display: block;
  width: auto;
`

interface Props {
  size?: 'sm' | 'md' | 'lg'
  /** primary = navy wordmark for light backgrounds, secondary = white wordmark for dark backgrounds */
  variant?: 'primary' | 'secondary'
}

export const InktopusLogo: React.FC<Props> = ({ size = 'sm', variant = 'primary' }) => {
  return <Image src={SOURCES[variant]} alt="Inktopus" style={{ height: HEIGHTS[size] }} />
}
