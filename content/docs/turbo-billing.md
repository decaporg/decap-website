---
title: Billing and plans
description: "Decap Turbo plans and billing: compare Free, Starter, Pro and Agency, upgrade or cancel, manage invoices and payment details, and usage limits."
group: Turbo
weight: 60
aliases:
  - /turbo-billing/
---

Managing your plan, add-ons and payment details. Tiers and prices are on the [plans page](/turbo/#plans).

Billing is per organization, owner-only, from the organization's **Billing** page. [Paddle](https://www.paddle.com) is the merchant of record — you'll see Paddle's checkout when upgrading and Paddle's portal when changing a card.

## Plans

| | Free | Starter | Pro | Agency |
|---|---|---|---|---|
| Sites | 1 | 2 | 3, plus €10 a site | 20, plus €10 a site |
| Seats | 1 | 1 | 5, plus €6 a seat | 30, plus €6 a seat |
| CMS saves a month | 100 | 500 | No limit | No limit |
| Content and media a month | 5 GB | 20 GB | 50 GB | 250 GB |
| Deploy notifications | — | ✓ | ✓ | ✓ |
| Site variables, media library, custom roles | — | — | ✓ | ✓ |
| Priority support | — | €99 add-on | €99 add-on | €99 add-on |

Prices are on the [plans page](/turbo/#plans).

**One Free or Starter organization per Git account.** Each GitHub account or organization the Turbo app is installed on, or each GitLab account, can back one organization on Free or Starter. Connecting the same Git account to another organization needs Pro there; the Git connection page says so when it applies. Reconnecting an organization to the account it already uses always works.

## Trying Pro

New organizations start on Free. From **Plan & add-ons** you can start a 14-day Pro trial. The page shows the date it runs until.

The trial is exactly Pro: 3 sites, 5 seats, custom roles and Pro's monthly limits. It unlocks every Pro feature except **priority support**, which needs a payment method on file. Priority support is a service rather than a feature — a response-time commitment backed by people — so it isn't given away with a trial.

It's a 14-day trial, once per customer, on their first organization.

If no payment method is added before it ends, you get a week's grace at full access, then the organization moves to Free — see [Downgrading](#downgrading-and-cancelling). Owners (or your billing address, if set) are emailed before the trial ends and during the grace week. Nothing is deleted.

Adding a card during a trial doesn't charge immediately: the first charge falls on the date the trial would have ended.

## Upgrading

Subscribing to Starter or Pro from Free opens a checkout overlay in place, no redirect. The plan updates within seconds and the page reloads.

On Starter, **Upgrade to Pro** on the Pro card moves the subscription to Pro straight away, using the card on file. The page shows the prorated amount for the rest of the billing period, and the new monthly total, before you confirm.

Add-ons are managed from the same page and take effect immediately: extra sites and extra seats on Pro, priority support on Starter and Pro.

## Billing details

The **Billing details** tab holds what appears on invoices and where they go: billing email, company name, VAT/tax ID. Fill in the company name and tax ID before your first charge if you need a VAT-usable invoice.

The billing email is only a destination. It needs no Turbo account, grants no access, and one address can serve several organizations. Because it receives financial documents it must be confirmed: saving one sends a link there, and until someone opens it, billing mail keeps going to the owners. With no billing email set, everything goes to every owner.

## Downgrading and cancelling

Downgrading is scheduled for the end of the current billing period — you keep Pro until then, and the page shows the date.

When it takes effect, or if a subscription is cancelled for payment reasons:

- Every site except one is [locked](/docs/turbo-roles-and-members/#site-locking). You choose which to keep active.
- Every organization member other than the owner is locked out.
- Pending invitations are revoked.

Nothing is deleted. Subscribing again unlocks sites and memberships oldest first, as far as the plan reaches — so an organization that had four sites and dropped to Free gets three back on Pro, and the fourth stays read-only until you add an extra site. Revoked invitations aren't restored.

An organization that was on Free Legacy before it subscribed, or before it started a trial, moves to Free when the subscription or trial ends, not back to Free Legacy. [What Free Legacy is](/blog/decap-turbo-new-plans/#if-you-are-on-free-today).

## Invoices and payment method

**Invoices** lists them live from Paddle with a PDF each; nothing is mirrored into Turbo. The payment method is read-only here — updating it opens Paddle's portal.

## Usage and fair use

**Usage** shows sites and seats against your limits, with locked sites counted separately, and this month's CMS saves and data against the plan's monthly limits.

Turbo doesn't bill on usage. Your invoice is the same every month apart from add-ons. Instead every plan has the limits above and is subject to the fair-use section of the [Terms](/turbo/terms/#7-plans-limits-and-fair-use); exceeding fair use triggers a manual review, not a charge.

### Monthly limits

Free, Starter and Pro count **CMS saves** and **content and media** per monthly period, and the Usage tab shows when the current one ends.

- **On a paid plan or a trial,** a period is the billing period: a new one starts on each renewal date. Subscribing starts a fresh one, so the plan's full allowance begins with your first payment.
- **On Free,** a new period starts each month on the day of the month the organization started on Free: the day it was created, or the day it moved to Free from a paid plan or a trial.

- **A CMS save** is one commit Turbo makes for an editor: saving or publishing an entry, together with any media uploaded with it.
- **Content and media** is the size of the files in those saves, counted at their real size. Turbo stores no media itself: files go to your repository, or to your own bucket through the [media library](/docs/turbo-media-proxy/), which doesn't count here.

Owners (or the billing address, if one is confirmed) get an email at 75%, 90% and 97% of a limit, and the dashboard shows a banner to everyone in the organization from 75%. The save that reaches a limit goes through. After that, saving through the CMS pauses until the next period starts or until the organization upgrades, and the editor sees why when they try to save. Reading and previewing keep working, nothing already saved is affected, and nothing is charged.

### Daily request ceilings

One enforced number sits behind fair use: proxy requests per day, per organization.

| Plan | Requests/day |
|---|---|
| Free | 2,500 |
| Starter | 5,000 |
| Pro | 20,000, plus 20,000 per extra-site add-on |
| Agency | 100,000 |

A Pro organization with two extra sites gets 60,000. An organization on the Pro trial gets Pro's base 20,000.

**Counted:** everything an editor's CMS session sends through the Git proxy — loading collections, opening entries, saving, publishing, and repo-hosted media. Requests Turbo answers from its own store count too, since the ceiling is measured at the proxy's front door.

**Not counted:** the Turbo dashboard itself, and media served through the [media library](/docs/turbo-media-proxy/), which doesn't touch the Git proxy.

It's a burst backstop, sized so a compromised account or runaway script can't exhaust shared capacity. Editorial work sits orders of magnitude below it; the realistic way to hit it is the first sync of a very large repository.

Over the ceiling, the proxy returns **429** with a `Retry-After` header, and saves and loads fail in the CMS. Nothing is charged, locked or deleted, and the counter resets on a 24-hour boundary. There's also a per-user limit of 10,000 requests a minute, which only a runaway loop reaches.

These numbers live here rather than in the Terms so they can be raised without a contract amendment. The Terms commit us to notice before **lowering** one.

## Agency

Set up with us rather than through self-serve checkout — [talk to us](/contact/?topic=agency) from the [plans page](/turbo/#plans). Each client organization is set up for you and billed together. Invoicing, an SLA, an annual contract and a dedicated database are available as options.

Agency (like an Enterprise agreement from before it) is invoiced directly by PM, poslovni mediji d.o.o., not through Paddle, so there's no card on file and no invoice list in the dashboard. The Billing page shows a note instead of plan cards.
