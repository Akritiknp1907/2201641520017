import React from 'react'
import { Container, Typography, Box } from '@mui/material'
import UrlShortener from './components/UrlShortener'

export default function App() {
  return (
    <Container maxWidth="sm">
      <Box mt={5} mb={3}>
        <Typography variant="h4" align="center" gutterBottom>
          URL Shortener
        </Typography>
        <Typography variant="body1" align="center" color="textSecondary">
          Enter a long URL to generate a short link.
        </Typography>
      </Box>
      <UrlShortener />
    </Container>
  )
}
