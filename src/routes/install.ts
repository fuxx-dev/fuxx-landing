import { createFileRoute } from '@tanstack/react-router'
import { installRedirect } from '../lib/install'

export const Route = createFileRoute('/install')({
  server: {
    handlers: {
      GET: async () => installRedirect(),
    },
  },
})
