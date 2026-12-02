'use client'

import posthog from 'posthog-js'
import { PostHogProvider as PHProvider } from 'posthog-js/react'
import { useEffect } from 'react'

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY!, {
      api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
      // capture_pageview: false, // Manual pageview capture for App Router single-page navigation
      capture_pageleave: true, // Enables time on page capture
    })
  }, [])

  return <PHProvider client={posthog}>{children}</PHProvider>
}