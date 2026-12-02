# 13. Challenge downloads served with the site

Status: Accepted. Decided by the Tech Lead on 2026-12-02.

Date: 2026-12-02

## Context

Some challenges give players files to download, such as packet captures, disk images or logs. A separate storage service like Cloudflare R2 has a free tier, but it adds an account, keys and possibly a card on file. Our files are small and players are meant to download them anyway.

## Decision

At build time the challenge loader copies each released challenge's player files from the private challenges repo (decision 9) into the site's static files. They are never committed to the public repo. Answers, hints and writeups are never copied. Unreleased challenges are not copied.

## Consequences

No extra service or secret beyond the deploy key. Each file should stay under about 20 MB. If files grow past what the host handles well, we write a new note to move them to object storage such as Cloudflare R2.

## Sources

- Cloudflare R2 pricing, for the fallback: https://developers.cloudflare.com/r2/pricing/
