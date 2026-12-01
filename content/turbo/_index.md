---
linkTitle: Decap Turbo
title: Decap Turbo — managed hosting for Decap CMS
description: Managed hosting for Decap CMS — hosted auth, Git host rate-limit shielding, a database-backed content store, roles, and site variables.
hero:
  cta:
    primary:
      text: Sign up
      href: 'https://turbo.decapcms.org/signup'
    secondary:
      text: Log in
      href: 'https://turbo.decapcms.org/login'
intro: "Decap CMS is a free, open-source, Git-based content management system — you can self-host it yourself, for free, forever. Decap Turbo is a paid layer on top of it: we run the infrastructure for you."
features:
  title: What you get
  roadmap_note: "More is on the way. Turbo ships new features on a rolling basis — see what's shipped, in beta, and on the roadmap on the [features page](/features/)."
  items:
    - title: Faster CMS performance
      icon: turbo-speed
      description: A database proxy serves collections much faster than a Git API call for each file.
    - title: Hosted auth & user management
      icon: users
      description: Invite editors and manage roles — no auth server or OAuth app for you to run.
    - title: Git host rate-limit shielding
      icon: lightning
      description: A request proxy between your editors and your GitHub or GitLab API, so large collections stop hitting rate limits.
    - title: S3-compatible media library
      icon: database
      description: Upload and browse assets in your own bucket — AWS S3, Cloudflare R2, Bunny, or any S3-compatible provider. Available on Pro and above.
    - title: Role-based access control
      icon: shield
      description: Org-level owner and member roles, plus per-site Full access and custom roles for larger teams.
    - title: Site variables
      icon: lock
      description: Store credentials your site needs outside config.yml — mark sensitive ones as secret to encrypt them at rest. Available on Pro and above.
    - title: Know when it's live
      icon: check-circle
      description: Editors are told the moment their saved change is actually live, not just committed — available today for GitHub-hosted sites.
    - title: Activity log
      icon: calendar
      description: See who changed what, in which collection, and when — visible to your organization's owners.
plans:
  title: Choose your plan
  description: "Decap CMS is and will remain free and open source. Decap Turbo is an optional upgrade for teams that need more features. Signing up puts you on the Free plan, and you can try Pro free for 14 days, no credit card required."
  items:
    - id: free
      icon: check-circle
      name: Free
      description: Try the real product on a real site
      price_label: "€0"
      includes: 1 site + 1 seat
      subtext: Free forever
      cta_text: Sign up
      cta_href: 'https://turbo.decapcms.org/signup'
      free: true
      features:
        - Faster CMS
        - Git host request shielding
        - Activity log
        - 100 CMS saves and 5 GB a month
        - Community support
    - id: starter
      icon: check-circle
      name: Starter
      description: For one person running their own sites
      price: "€6.90"
      price_monthly: "€6.90"
      includes: 2 sites + 1 seat
      subtext: Billed monthly
      cta_text: Sign up
      cta_href: 'https://turbo.decapcms.org/signup'
      features:
        - Everything in Free
        - Deploy notifications
        - 500 CMS saves and 20 GB a month
        - Priority support add-on
    - id: pro
      icon: rocket
      name: Pro
      featured: true
      description: For small teams and freelancers with clients
      price: "€24"
      price_monthly: "€24"
      includes: 3 sites + 5 seats
      additional_seat_price: "€6"
      additional_project_price: "€10"
      subtext: Try Pro free for 14 days
      cta_text: Sign up
      cta_href: 'https://turbo.decapcms.org/signup'
      features:
        - Everything in Starter
        - Unlimited CMS saves, 50 GB a month
        - Custom roles
        - Site variables and secrets
        - S3-compatible media library
        - Email support
    - id: agency
      icon: business
      name: Agency
      description: For agencies building sites for clients
      price: "€129"
      price_monthly: "€129"
      includes: From 20 sites + 30 seats across client organizations
      subtext: "Need invoicing, an SLA or your own database? Ask about Agency options."
      cta_text: Talk to us
      cta_href: '/contact/?topic=agency'
      features:
        - Everything in Pro
        - Client organizations billed together
        - 250 GB a month
        - Pay by invoice
        - SLA and a dedicated database on request
billing_note: "All prices are in EUR, billed monthly, tax included. There's no yearly self-serve option — every plan is month-to-month. Payments are processed by [Paddle.com](https://www.paddle.com), our reseller and merchant of record; Agency can also be invoiced directly. See our [Terms of Service](/turbo/terms/), [Privacy Policy](/turbo/privacy/), and [Refund Policy](/turbo/refunds/)."
faq:
  title: Frequently asked questions
  items:
    - q: How is this different from self-hosting Decap CMS?
      a: "Decap CMS is free and open source — you self-host it with your own Git backend and auth. Decap Turbo is a managed layer on top: we run the infrastructure (auth, request proxying, content store, roles, site variables) so you don't have to."
    - q: Does Turbo replace Decap CMS?
      a: "No — Turbo runs alongside Decap CMS, it doesn't fork or replace it. You still get the same open-source editing experience; Turbo just removes the operational burden of hosting the supporting infrastructure."
    - q: Is the Free plan actually free, or is it a trial?
      a: "It's free, not a trial. Self-hosted Decap CMS is free because it's open source — you bring your own Git backend and auth, and run the infrastructure yourself. The Decap Turbo Free plan is free because we run the managed infrastructure for you, capped to one site, one seat and 100 CMS saves a month. Neither one is a trial of the other, and paying for Decap Turbo never means paying for Decap CMS itself."
    - q: What counts as a CMS save, and what happens at the limit?
      a: "Saving or publishing an entry is one save, together with any media uploaded with it, and the size of those files counts toward the monthly data limit. Owners get an email at 75%, 90% and 97%, and the dashboard shows a meter. The save that reaches the limit goes through; after that, saving pauses until the next monthly period or until you upgrade. A period starts on your billing date, and on Free on the day of the month you signed up. Reading and previewing keep working, nothing already saved is affected, and nothing is ever charged for going over."
    - q: Why only one Free or Starter organization per GitHub account?
      a: "Free and Starter are for one person's own sites. Each GitHub account or organization the Turbo app is installed on, or each GitLab account, can back one Free or Starter organization. A second organization on the same Git account needs Pro, which is built for working with others: more sites, five seats and custom roles."
    - q: How does the Pro trial work?
      a: "An organization owner can start a 14-day Pro trial from the organization's Billing page. The trial is exactly Pro: 3 sites, 5 seats, custom roles, and every Pro feature except priority support. Nothing is switched on for you: skip it and you simply stay on Free. It's one trial per person, on their first organization."
    - q: What happens when the Pro trial ends?
      a: "If you haven't added a payment method by then, you keep a week's grace at full Pro access — we email owners before the trial ends and again during the grace week. After that the organization moves to Free: one site stays editable, every other site becomes read-only, members other than the owner lose access, and pending invitations are revoked. **Nothing is deleted.** Subscribing unlocks it all again, oldest sites first, as far as your plan's limits reach. See [Billing and plans](/docs/turbo-billing/) for the detail."
    - q: How does billing work?
      a: "Plans are billed monthly with no long-term commitment. Payments are processed by Paddle.com, our reseller and merchant of record. Moving from Starter to Pro takes effect straight away, and you pay the difference for the rest of the month."
    - q: Can I add more sites or seats without upgrading plans?
      a: "On Pro, yes: extra sites are €10 and extra seats €6 a month each. Starter has no add-on sites or seats; Pro is the next step. Agency starts at 20 sites and 30 seats across your client organizations."
    - q: I signed up before 7 December 2026. Does anything change for me?
      a: "No. Your organization keeps the plan it had, with the same conditions. [What changed, and why](/blog/decap-turbo-new-plans/)."
    - q: Is custom feature development included in Decap Turbo plans?
      a: "No. Turbo plans cover the managed platform itself — hosted auth, Git host request shielding, the database-backed content store, roles, and site variables. They don't include bespoke development work on your site or on Decap CMS."
cta_section:
  title: Ready to get started?
  description: Sign up free — 1 site, 1 seat. Try Pro free for 14 days.
  buttons:
    primary:
      text: Sign up
      href: 'https://turbo.decapcms.org/signup'
    secondary:
      text: Sign in
      href: 'https://turbo.decapcms.org/login'
    docs:
      text: Turbo docs
      href: '/docs/turbo-overview/'
comparison:
  title: Compare plans
  description: "Pro is €24 a month and grows by the unit. Agency starts at €129 for 20 sites and 30 seats across your client organizations."
  columns:
    - name: Free
      price: "€0"
      period: "/ month"
    - name: Starter
      price: "€6.90"
      period: "/ month"
    - name: Pro
      price: "€24"
      period: "/ month"
    - name: Agency
      price: "€129"
      period: "/ month"
  sections:
    - title: Core
      rows:
        - feature: Sites included
          values: ["1", "2", "3", "20"]
        - feature: Extra sites
          values: [false, false, "€10/site/mo", "€10/site/mo"]
        - feature: Seats included
          values: ["1", "1", "5", "30"]
        - feature: Extra seats
          values: [false, false, "€6/seat/mo", "€6/seat/mo"]
        - feature: CMS saves a month
          values: ["100", "500", "Unlimited", "Unlimited"]
          tooltip: "Saving or publishing an entry is one save, with any media uploaded alongside it. Counts start again each month on your billing date, or on Free on the day of the month you signed up."
        - feature: Content and media a month
          values: ["5 GB", "20 GB", "50 GB", "250 GB"]
          tooltip: "The size of the files saved through the CMS that month. Turbo stores no media itself; files go to your repository or your own bucket."
        - feature: Hosted auth & user management
          values: [true, true, true, true]
        - feature: Git host rate-limit shielding
          values: [true, true, true, true]
        - feature: Database-backed content store
          values: [true, true, true, true]
        - feature: Media/asset proxy (S3-compatible, incl. Bunny & R2)
          values: [false, false, true, true]
        - feature: Site variables and secrets
          values: [false, false, true, true]
          tooltip: "Store credentials your site needs outside config.yml. Values marked secret are encrypted at rest."
        - feature: Deploy notifications
          values: [false, true, true, true]
          tooltip: "Currently available for GitHub-hosted sites. GitLab support is on the roadmap."
        - feature: Activity log
          values: [true, true, true, true]
    - title: For agencies
      rows:
        - feature: Agency dashboard
          values: [false, false, false, true]
          tooltip: "Every client organization in one place, with its sites, members and usage."
        - feature: Sites and seats shared across clients
          values: [false, false, false, true]
          tooltip: "Your sites and seats are one pool, used by whichever client organization needs them."
        - feature: One bill for all client organizations
          values: [false, false, false, true]
    - title: Access control
      rows:
        - feature: Roles & permissions
          values: [true, true, true, true]
          tooltip: "Org-level owner and member roles, plus each site's built-in Full access role. Assigning them is free on every plan."
        - feature: Custom/granular roles
          values: [false, false, "Included", "Included"]
          tooltip: "Define named per-collection roles, or a per-member custom override."
    - title: Support
      rows:
        - feature: Community support
          values: [true, true, true, true]
        - feature: Email support
          values: [false, false, true, true]
        - feature: Priority support add-on
          values: [false, "€99/mo", "€99/mo", "€99/mo"]
          tooltip: "An answer within one business day."
        - feature: Pay by invoice
          values: [false, false, "On request", "On request"]
        - feature: SLA and dedicated database
          values: [false, false, false, "On request"]
---
