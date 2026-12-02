"use client";

import React from "react";
import { profile } from "@/data";
import { FloatingDock } from "./ui/floatingDock";
import { Github, Mail, Linkedin, Twitter, Video } from "lucide-react";
import posthog from "posthog-js";

// Analytics Tracking Helpers
const trackSocialDockClick = (title: string, href: string) => {
  if (title === "Email") {
    posthog.capture("contact_intent", {
      method: "email_click",
      location: "floating_dock",
      target_email: profile.email,
    });
  } else {
    posthog.capture("outbound_profile_clicked", {
      platform: title.toLowerCase(),
      target_url: href,
      location: "floating_dock",
    });
  }
};

export function SocialLinks() {
  const links = [
    {
      title: "GitHub",
      icon: <Github className="h-5 w-5" />,
      href: profile.github,
      onClick: () => trackSocialDockClick("GitHub", profile.github),
    },
    {
      title: "Email",
      icon: <Mail className="h-5 w-5" />,
      href: `mailto:${profile.email}?subject=General%20Inquiry&body=Hi%20Hamza,%0A%0AI%20hope%20this%20message%20finds%20you%20well.%20I%20wanted%20to%20reach%20out%20regarding...`,
      onClick: () => trackSocialDockClick("Email", `mailto:${profile.email}`),
    },
    {
      title: "LinkedIn",
      icon: <Linkedin className="h-5 w-5" />,
      href: profile.linkedin,
      onClick: () => trackSocialDockClick("LinkedIn", profile.linkedin),
    },
    {
      title: "Twitter",
      icon: <Twitter className="h-5 w-5" />,
      href: profile.twitter,
      onClick: () => trackSocialDockClick("Twitter", profile.twitter),
    },
    {
      title: "TikTok",
      icon: <Video className="h-5 w-5" />,
      href: profile.tiktok,
      onClick: () => trackSocialDockClick("TikTok", profile.tiktok),
    },
  ];

  return (
    <div
      className="flex items-center justify-center w-full mt-12"
      onClick={(e) => {
        // Fallback Delegation: Captures clicks on FloatingDock links if UI component doesn't forward custom onClick handlers
        const targetAnchor = (e.target as HTMLElement).closest("a");
        if (targetAnchor) {
          const href = targetAnchor.getAttribute("href");
          const matchedLink = links.find((l) => l.href === href);
          if (matchedLink) {
            matchedLink.onClick();
          }
        }
      }}
    >
      <FloatingDock items={links} />
    </div>
  );
}