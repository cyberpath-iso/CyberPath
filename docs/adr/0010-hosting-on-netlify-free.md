# 10. Hosting on Netlify Free

Status: Accepted. Decided by the Tech Lead on 2026-12-02. DevSecOps runs it and may propose a replacement note.

Date: 2026-12-02

## Context

We need to host one Next.js 16 app (decision 1) for free. Three free options were compared:

- Vercel Hobby: its terms limit Hobby to personal, non-commercial use. A student organization's site is not personal use, so this is a risk.
- Cloudflare Workers Free: 10 ms of CPU per request and a 3 MiB size limit, and Cloudflare now steers new Next.js apps away from its OpenNext adapter.
- Netlify Free: allows commercial projects, supports Next.js 16, and gives a fixed monthly credit allowance with no overage bills.

## Decision

We host on the Netlify Free plan, owned by the organization account (decision 17). Every pull request gets a deploy preview.

Production deploys from a protected `release` branch, not from `main`. `main` deploys as a branch deploy and serves as the test site. Once a week we merge `main` into `release`. Urgent fixes can go out between releases.

## Consequences

Hosting costs nothing and cannot surprise us with a bill: when credits run out the site waits for the next cycle instead of charging. The Free plan has 300 credits a month. A production deploy costs 15 and bandwidth costs 20 per GB, while deploy previews and branch deploys cost none. Deploying on every merge would use the whole month in 20 merges and pause the site. Weekly releases use about 60 to 75, which leaves about 11 GB of traffic before other usage. DevSecOps checks credit use weekly. If credits are too tight near launch, we write a new note to move to a paid plan or another host. The code does not change between hosts.

## Sources

- Vercel fair use guidelines: https://vercel.com/docs/limits/fair-use-guidelines
- Cloudflare Workers limits: https://developers.cloudflare.com/workers/platform/limits/
- Cloudflare OpenNext guide: https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/
- Netlify Free plan: https://www.netlify.com/blog/introducing-netlify-free-plan/
- Netlify credit-based plans: https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/
