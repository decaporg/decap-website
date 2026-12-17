---
title: Decap Turbo overview
description: "Decap Turbo is a hosted backend for Decap CMS: editors log in without a Git host account, and large collections load faster through a caching proxy."
linkTitle: Overview
group: Turbo
weight: 10
---

[Decap Turbo](/turbo/) is a hosted backend for Decap CMS. Editors log in with a Turbo account instead of a Git host account, and API calls to GitHub or GitLab go through a server-side proxy that caches your repository's content — so large collections load in a handful of requests instead of one per entry.

Your content stays in your own Git repository. Every save is still a commit on the branch you configure.

[Sign up](https://turbo.decapcms.org/signup) to get an account.

## In this section

- **[Getting started](/docs/turbo-getting-started/)** — create an organization, connect your Git provider, create a site.
- **[Connecting a site](/docs/turbo-connecting-a-site/)** — point an existing `config.yml` at Turbo.
- **[How it works](/docs/turbo-how-it-works/)** — the org/site model, the proxy, and the login flow.
- **[Deploy status](/docs/turbo-deploy-status/)** — tell editors when their change is live. GitHub repositories only.
- **[Deploy status setup](/docs/turbo-deploy-status-setup/)** — the webhook, for hosts that don't report to GitHub.
- **[Organizations, sites, and roles](/docs/turbo-roles-and-members/)** — access control and invitations.
- **[Media library](/docs/turbo-media-proxy/)** — S3-compatible storage for uploads. Pro and above.
- **[Billing and plans](/docs/turbo-billing/)** — upgrading, downgrading, invoices, and request limits.
- **[Troubleshooting & FAQ](/docs/turbo-troubleshooting-faq/)** — common errors.

Pricing and the plan comparison live on the [product page](/turbo/).
