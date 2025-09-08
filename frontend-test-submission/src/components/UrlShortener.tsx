import React, { useState, useEffect } from 'react'
import { Box, TextField, Button, Typography, Paper, CircularProgress } from '@mui/material'
import { shortenUrl } from '../utils/api'
import { logEvent } from '../../../logging-middleware/src/logger'

export default function UrlShortener() {
  const [longUrl, setLongUrl] = useState('')
  const [shortUrl, setShortUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (shortUrl) {
      void logEvent('info', 'state', `Short URL generated: ${shortUrl}`)
    }
  }, [shortUrl])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLongUrl(e.target.value)
    void logEvent('debug', 'component', 'User changed URL input')
  }

  const handleShorten = async () => {
    void logEvent('info', 'component', 'User clicked shorten button')
    setLoading(true)
    setError('')
    try {
      void logEvent('debug', 'api', 'Shorten URL API call started')
      const result = await shortenUrl(longUrl)
      setShortUrl(result)
      void logEvent('info', 'api', 'Shorten URL API call succeeded')
    } catch (e) {
      setError('Failed to shorten URL. Please try again.')
      void logEvent('error', 'api', 'Shorten URL API call failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Paper elevation={3} sx={{ p: 3 }}>
      <Box display="flex" flexDirection="column" gap={2}>
        <TextField
          label="Long URL"
          variant="outlined"
          value={longUrl}
          onChange={handleInputChange}
          fullWidth
          placeholder="https://example.com/very/long/url"
        />
        <Button variant="contained" color="primary" onClick={handleShorten} disabled={loading || !longUrl}>
          {loading ? <CircularProgress size={24} /> : 'Shorten'}
        </Button>
        {shortUrl && (
          <Box mt={2}>
            <Typography variant="subtitle1" color="success.main">Short URL:</Typography>
            <Typography variant="h6"><a href={shortUrl} target="_blank" rel="noopener noreferrer">{shortUrl}</a></Typography>
          </Box>
        )}
        {error && <Typography color="error" variant="body2">{error}</Typography>}
      </Box>
    </Paper>
  )
}
