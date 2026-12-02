import posthog from 'posthog-js'

// 1. Conversion & High-Intent Actions
export const trackConversion = {
  resumeDownload: (sourceLocation: string) => {
    posthog.capture('resume_downloaded', {
      file_name: 'Hamza_Khan_Resume.pdf',
      location: sourceLocation, // e.g., 'hero', 'nav', 'footer'
    })
  },
  
  contactSubmit: (method: 'form' | 'email_copy' | 'email_click' | 'calendly') => {
    posthog.capture('contact_intent', {
      method,
    })
  },

  socialProfileClick: (platform: 'github' | 'linkedin' | 'fiverr' | 'twitter', targetUrl: string) => {
    posthog.capture('outbound_profile_clicked', {
      platform,
      target_url: targetUrl,
    })
  }
}

// 2. Project & Case Study Engagement
export const trackProjectEngagement = {
  cardClick: (projectName: string, techStack: string[]) => {
    posthog.capture('project_card_clicked', {
      project_name: projectName,
      tech_stack: techStack,
    })
  },

  linkClick: (projectName: string, type: 'live_demo' | 'source_code' | 'architecture_docs', targetUrl: string) => {
    posthog.capture('project_link_clicked', {
      project_name: projectName,
      link_type: type,
      target_url: targetUrl,
    })
  }
}