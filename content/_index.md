---
title: "Decap CMS | Open-Source Content Management System"
description: "Open source content management for your Git workflow"

# Hero Section
hero:
  headline: "Open&nbsp;source content&nbsp;management for your Git&nbsp;workflow"
  subhead: "Use Decap CMS with any static site generator for faster, more flexible web projects."
  benefits:
    - "Built for static sites and modern frontend workflows"
    - "Open source, free and self-hosted"
    - "Supports all major Git providers"
  buttons:
    - text: "Go to docs"
      href: "/docs/intro/"
      class: "button--primary"
    - text: "Try the interactive demo"
      href: "https://demo.decapcms.org"
      class: "button--secondary"
  image: "/img/hero-scheme.svg"
  imageAlt: "Decap CMS editor interface illustration"
  disclaimer: "Image is a representation and not how the actual Decap CMS looks like."

# Turbo Banner
turboBanner:
  label: "NEW"
  title: "Introducing Decap Turbo"
  description: "Decap Turbo is an extension for teams that need faster CMS performance, centralized access control, and additional collaboration and support capabilities."
  stat:
    value: "205 entries in 0.3s"
    description: "Read from Turbo's database instead of one Git API call per file (measured Sept 2026)"
    icon: "turbo-performance"
  benefits:
    - title: "Hosted authentication & roles"
      description: "Invite editors and manage permissions — no auth server or OAuth app for you to run."
    - title: "Faster CMS performance"
      description: "A database proxy serves collections much faster than a Git API call for each file."
    - title: "Rate-limit shielding"
      description: "A request proxy between your editors and GitHub or GitLab, so large collections stop hitting API limits."
    - title: "S3-compatible media library"
      description: "Upload and browse assets in your own bucket — AWS S3, R2, Bunny, or any S3-compatible provider."
    - title: "Deploy notifications"
      description: "Editors are told when their saved change is actually live, not just committed."
    - title: "Activity log"
      description: "See who changed what, in which collection, and when."
    - title: "Site variables"
      description: "Store credentials your site needs outside config.yml, with secrets encrypted at rest."
  button:
    text: "Learn more about Turbo"
    href: "/turbo/"

# Homepage Comparison
comparison:
  title: "Choose the setup that fits you"
  options:
    - title: "Decap CMS"
      description: "Best for teams that want an open-source, self-hosted CMS with full control over their workflow and infrastructure."
      theme: "core"
      button:
        text: "View docs"
        href: "/docs/intro/"
        class: "button--secondary"
      features:
        - "Open-source and self-hosted"
        - "Git-based editorial workflow"
        - "Bring your own auth and backend"
        - "Community-driven roadmap"
        - "Free forever under the MIT license"
    - title: "Decap Turbo"
      description: "Best for organizations that need faster CMS performance, centralized access control, and a smoother setup for larger editorial teams."
      theme: "turbo"
      button:
        text: "Check plans"
        href: "/turbo/#plans"
        class: "button--secondary-white-bg"
      features:
        - "Database proxy for faster CMS performance"
        - "Centralized authentication handling"
        - "User roles and permissions, with custom roles as a Pro add-on"
        - "Site variables, with secrets encrypted at rest"
        - "Priority support as a Pro add-on, included on Enterprise"

# Homepage Features
features:
  title: "Why people choose Decap CMS"
  description: "Decap CMS is strongest if you want an efficient developer and editorial experience, a Git-native implementation, ownership over your content, and a flexible, extensible platform. Below are the standout features."
  button:
    text: "All Decap CMS features"
    href: "/features/"
    class: "button--primary"

# Template Banner
templateBanner:
  title: "Getting started is simple and free"
  description: "Start with a template or add Decap CMS to an existing project. It's a flexible way to bring content editing into modern web workflows without changing the foundations of your site."
  buttons:
    - text: "Go to docs"
      href: "/docs/intro/"
      class: "button--primary"
    - text: "Start with a template"
      href: "/docs/start-with-a-template/"
      class: "button--secondary-white-bg"

# Values Section
values:
  title: "Built on principles that matter"
  description: "Decap CMS is an independent open-source project. Our values guide our work and our commitment to the community."
  items:
    - title: "Free & open source, forever"
      description: "Decap CMS is MIT-licensed. It is free today and will remain free for everyone, always."
      icon: "heart-outline"
    - title: "Own your content"
      description: "Your content lives in your own Git repository — not locked to any provider's database. You are always in control."
      icon: "book"
    - title: "Independent & EU-maintained"
      description: "No big tech ownership. Decap is independently maintained in the European Union with contributors from across the world."
      icon: "pin"
    - title: "Privacy & the open web"
      description: "We believe in privacy, democracy, and the open internet. We build tools that help editors and publishers launch and maintain their independent platforms."
      icon: "world-mesh"

# Awards Section
awards:
  title: "Awards"
  description: "Decap was recognized with these awards"
  items:
    - title: "Software Reviews Gold Medal 2023"
      href: "https://www.softwarereviews.com/categories/content-marketing?entitlement=gold_medal_Decap_CMS_%28formerly_Netlify%29_data_quadrant_awards_2023_content_marketing&utm_medium=badge&utm_source=netlify"
      image: "/img/sr-gold_medal-2023.png"

# Services Section
# Paused while under Paddle AUP review (2026-08-27) — uncomment to re-publish.
# services:
#   title: "Need expert support?"
#   description: "Decap maintainers and our partners offer a range of professional services to help you get the most out of Decap CMS."
#   button:
#     href: "/services/"
#     text: "View all services"

# Support Section
support:
  title: "Support our mission"
  description: "Help us maintain and improve Decap CMS for the entire community. Your support enables us to keep developing new features, fixing bugs, and providing documentation. Decap CMS is independently maintained by open-source enthusiasts. Every contribution helps us dedicate more time to improving the project."
  options:
    - title: "GitHub Sponsors"
      icon: "github-sponsors"
      description: "Support ongoing maintenance through GitHub's sponsorship program"
      button:
        text: "Sponsor on GitHub"
        href: "https://github.com/sponsors/decaporg"
        class: "button--primary"
    - title: "Open Collective"
      icon: "opencollective"
      description: "Support the project through Open Collective with transparent funding and expense tracking"
      button:
        text: "Support on OC"
        href: "https://opencollective.com/decap"
        class: "button--secondary"
    - title: "Exclusive partnership"
      icon: "partnership"
      description: "We are looking for a strategic partner to help us take Decap CMS to the next level"
      button:
        text: "Contact us"
        href: "/contact/?topic=partner"
        class: "button--secondary"

backers:
  partner:
    title: "Main partner"
    text: "PM d.o.o."
    href: "https://p-m.si"
    logo: "/img/pm_logo.png"
  backers:
    title: "Backers"
  fundedBy:
    text: "The investment is co-financed by the Republic of Slovenia and the European Union under the European Regional Development Fund."
    logos:
      - src: "/img/EN_Co-fundedbytheEU_RGB_POS.png"
        alt: "Co-funded by the EU"
      - src: "/img/i_feel_slo.png"
        alt: "I Feel Slovenia"
      - src: "/img/MK_EN.png"
        alt: "Republic of Slovenia - Ministry of Culture"
      - src: "/img/czk-logo.svg"
        alt: "Center za kreativnost"
---
