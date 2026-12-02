# Contributing

## Branches

- `main`: production, deployed to Cloudflare Pages. **No direct pushes.**
- `staging`: integration, deployed as a Cloudflare Pages preview. **No direct pushes.**
- Every change goes through its own branch and a **pull request to `staging`**, which the maintainer reviews and
  merges.
- Releasing to production is a `staging` → `main` PR.

## Branch names

| Prefix | Use |
|---|---|
| `feature/…` | New page, component or feature |
| `fix/…` | Bug fix |
| `content/…` | Site texts (FR / EN), case studies, visuals |
| `docs/…` | Documentation, spec |
| `chore/…` | Tooling, configuration, dependencies |
| `refactor/…` | Refactoring with no change in behaviour |
| `test/…` | Adding or fixing tests |

## Commits

- Short, explicit messages in the imperative mood (e.g. `Add skip link`).
- No mention of assistant tools and no automatic co-author in commit messages or PR descriptions.
- One commit per logical step. In the TDD cycle the failing test is committed **before** the code that makes it
  pass.

## Language

- **Everything in the repository is in English**: code, comments, test names, docs, specs, commits and PRs.
- The only exceptions are the site's user-facing texts (French and English), written in `specs/content.md` and, from
  phase 3, in `src/content/`.

## Pull requests

- Title and description in English, following `.github/pull_request_template.md`.
- A PR lists the spec ids it covers (`R-A11Y-02`, `R-SEC-04`, …) or says "none".

## Method: SDD + TDD

1. A requirement is first written in `specs/` with an id (`R-…`) and examples (`EX-…`, *Given / When / Then*).
2. Each example becomes a failing test (red). Then code makes it pass (green). Then refactor.
3. No code is written for a requirement that is not in the spec. See [specs/README.md](specs/README.md).

## Dependencies

- Every new dependency is proposed first, with its weight and its use, and added only once approved.
- Versions are pinned in the lockfile; GitHub Actions are pinned by commit SHA.

## Security

See [SECURITY.md](SECURITY.md): no secrets in Git, CI secrets in GitHub secrets, runtime secrets in Cloudflare.
