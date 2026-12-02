'use me'

import { useEffect, useRef } from 'react'
import posthog from 'posthog-js'

export function useScrollDepth(projectName: string) {
  const trackedDepths = useRef<Set<number>>(new Set())

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
      if (scrollHeight <= 0) return

      const scrollPercentage = Math.round((window.scrollY / scrollHeight) * 100)
      const thresholds = [25, 50, 75, 100]

      thresholds.forEach((threshold) => {
        if (scrollPercentage >= threshold && !trackedDepths.current.has(threshold)) {
          trackedDepths.current.add(threshold)
          posthog.capture('case_study_scroll_depth', {
            project_name: projectName,
            depth_percentage: threshold,
          })
        }
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [projectName])
}