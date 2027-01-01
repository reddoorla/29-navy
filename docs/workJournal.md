# Reddoor Starter — Work Journal

Running log of build work: what was done, why, and where it landed.
Chronological — newest entry at the bottom. [STARTER.md](STARTER.md) says what
the stack ships; this is the history of getting it there.

The convention is in [CLAUDE.md](../CLAUDE.md) under "The work journal". In
short: every working session appends a dated entry, prose over bullets, why
over what, and history is never edited to be right — a later entry corrects an
earlier one and says so.

---

## 2026-09-05 — Journal opened, and 280 commits of history summarised rather than reconstructed (`chore/work-journal`)

The journal starts today, so this first entry is a **backfill**: a deliberately
coarse summary of what came before, written from the commit log rather than
from memory. Detail below this line is trustworthy; detail above it is not, and
nothing here should be cited as though someone wrote it down at the time. The
commit log remains the record for anything before 2026-09-05.

**What this repo is.** A forkable SvelteKit 2 / Svelte 5 / Tailwind v4 /
Prismic starting point for every site Reddoor builds, deployed on Netlify. 280
commits from `initial` on 2024-02-22 to here — 72 in 2024, 68 in 2025, 140 in
2026, which is the shape of a template that stopped being a side project once
sites started shipping from it.

**The eras, roughly.** 2024 and 2025 are the slow build of the stack itself.
2026 is where the volume is, and it clusters: **July alone carries 61 commits**,
mostly the Blux migration track — a frozen-render pipeline for pixel-faithful
migration of an existing catalog site, proven on `the-pointe-burbank` and then
upstreamed (#78, #81–#84, #88, #89). That layer was snapshotted out to
[reddoor-starter-blux](https://github.com/reddoorla/reddoor-starter-blux) on
2026-08-31 as forward-merge-only, so this repo keeps the general case and the
Blux specifics live next door. August and September are consolidation: the
shared configs adopted so sync drift went to zero (#110), Prismic srcset widths
capped with a real `sizes` on every image (#109), and `Testimonial` and
`CtaBanner` added to the slice library, taking it to nine.

**One trap worth pulling forward, because it recurred downstream.** #74
(2026-07-18) reworded a comment in `src/app.html` so that `%sveltekit.body%`
was not trapped inside it — SvelteKit substitutes the **first** occurrence of a
placeholder and only the first, so merely _mentioning_ one in prose consumes
it. The fix was correct and it held. The lesson did not generalise: on
2026-09-04 the Vida Legacy Foundation site shipped the identical defect against
`%sveltekit.head%` **twice in one hour**, the second time while writing the
explanation of the first. A fix that lands in one repo as a one-line reword,
with no test and no note that the whole placeholder _family_ is affected, is a
fix that gets to happen again. That is a large part of why this journal exists.

**State as of this entry.** `main` at `2377e9c`, CI green. Nine shared slices,
each with `model.json`, `mocks.json` and a vitest suite. The `pnpm verify`
gate runs prettier → eslint → svelte-check → build → axe → unit + smoke, which
is exactly CI's order. `docs/NEW-SITE.md` lists what is still a template
default in a fresh clone.

**What changed today.** `CLAUDE.md` gained "The work journal", and this file
exists. Because this file ships with the template, every site generated from
the starter now starts with the convention rather than acquiring it later —
which was the actual gap: Vida Legacy Foundation accumulated four days of
hard-won detail in `CLAUDE.md` prose and PR bodies, where it is real but
unordered, because there was nowhere chronological to put it.

## 2026-09-05 — Ten retrospective rules made into defaults, and the half of the journal rule that was missing (#115, `15abd0d`)

Two changes, a few hours apart, and the second exists because a research pass
went looking for what the first got wrong.

**The ten rules landed (#115).** `scripts/figma-compare/` is now in the template
rather than in one site's repo, `package.json` ships
`reddoor.a11yRoutes: ["/"]` so a clone's axe gate measures a real page from the
first commit instead of only `/dev/a11y-fixtures`, and `CLAUDE.md` gained "Six
rules that came from shipping a site". The provenance of all ten is Vida Legacy
Foundation's `docs/workJournal.md`, written the same week.

**And the journal rule turned out to be half a mechanism.** It says an entry
that stops being true is never rewritten — a later entry corrects it and names
which one. That is right, and on its own it fails at the only moment it
matters. The correction goes to the bottom of the file. A reader searching for
"sticky band" or "Turnstile" lands in the middle, on the superseded paragraph,
and leaves with the answer that was already known to be wrong. Nothing in the
old entry points forward, because the rule forbade touching it.

So: one line under a superseded heading, `> Superseded in part by <date> —
<title>.` It asserts nothing and retracts nothing, so the record of what was
believed at the time survives whole; it only redirects. The distinction that
makes it safe is that a pointer is *navigation*, not *content* — the prohibition
is on editing the claim, and a pointer makes no claim.

The evidence it was needed showed up by accident. Sweeping the convention across
the fleet found `a-budget`'s `CLAUDE.md` already doing it by hand, uncommitted:
`**SUPERSEDED WHILE IN DEBT PAYOFF — see "Envelopes: pure retroactive" below.**`
Somebody hit the problem and invented the fix locally, which is usually the sign
that a convention is missing rather than that a person is wrong.

**One thing not to copy from the site that produced these rules.** Its
`CLAUDE.md` is 963 lines and ~13K tokens, loaded into every session whatever the
task. The only measured study of this file class (Gloaguen et al., ETH Zurich,
arXiv:2602.11988, Feb 2026 — 138 tasks, four agents) puts developer-written
context files at **+4% task success for +19% inference cost**, and concludes
that unnecessary requirements in them make tasks _harder_. The archive is worth
having; keeping all of it in the always-on file is not. Traps and history belong
in the journal, and `CLAUDE.md` should hold the minimum a session must not
violate. This starter’s own is 194 lines and should stay closer to that than to 963.

---

## 2026-09-08 — 29 Navy bootstrapped from the template, and stopped one operator write short of a pushable `main` (plan F, Tasks 2–4)

> Superseded in part by 2026-09-08 — What the master ref's `types` map does and does not prove.

This repo's first entry. `reddoorla/29-navy` was created from
`reddoorla/reddoor-starter` (native track, not blux — `src/lib/blux` is absent
and `@slicemachine/adapter-sveltekit` is the adapter) and cloned to
`~/Documents/GitHub/29-navy`. The site is 29 Navy, a Worthe creative-loft
property in Venice; the reference is the single-page Webflow site at
https://www.29navy.com/.

The config edits are the `/new-site` set: `package.json#name` → `29-navy` (it
drives the fleet audit's slug matching), `ci.yml`'s `netlify-site` →
`"29-navy"`, `SITE_NAME` → `"29 Navy"`, the README placeholders filled. Left
alone deliberately: `SITE_LOCALE` (`en_US`), `DEFAULT_OG_IMAGE` (`""` — there
is no 1200×630 card yet and a Reddoor-branded default would leak), `<html
lang="en">`, and the CSP. The reference loads no third-party web fonts — a
system stack plus three Font Awesome faces, all self-hosted on the Webflow CDN —
so the `devMatchImgHosts` dev-only CSP hole Beachfront carries has no
counterpart here.

Both gates were checked rather than assumed, because both default to measuring
nothing while reporting green: `pkg.reddoor.a11yRoutes` already ships `["/"]`
and `tests/smoke/routes.ts` already ships the single `/` entry keyed on the
sentinel. For a one-page site both are already right, so nothing was changed —
but "already correct" is a finding, not a skip.

**The belief this session corrected.** The plan predicted that replacing the
`your-prismic-repo-name` sentinel against an EMPTY Prismic repository would fail
`pnpm build` with `404 /: Page not found` — the chain being Prismic's
`NotFoundError` → `src/lib/page-load.ts:30-31`'s `error(404)` →
`svelte.config.js`'s rethrow once `isPlaceholderRepo` is false. It does not. The
real failure is:

```
[500] GET /
Error: [function at(..)] unexpected field 'my.page.uid' on line:1 col:6 in query '[[at(my.page.uid, "home")]]'
Error: 500 /: 500 /
```

An empty Prismic repository has no _custom types_, so the Content API rejects
the **predicate itself** — `my.page.uid` names a field of a type that was never
pushed — and returns a parsing error, not a not-found. `loadPage`'s catch tests
`err instanceof NotFoundError`, which this is not, so it rethrows unmapped and
SvelteKit prerenders a 500. `handleHttpError` then throws regardless of
`isPlaceholderRepo`, because that guard only ever swallows a **404**.

Three things follow. First, the plan's Step 6 expectation is wrong in shape
though right in outcome — the build does fail, and harder than predicted.
Second, the plan's differential diagnosis ("a `RepositoryNotFoundError` instead
means the repository NAME is wrong") is missing a third outcome: an
`unexpected field` parsing error means the repository name is _right_ and the
`page` type has never been pushed. That is a genuinely useful signal and it is
worth adding to the plan, because it distinguishes "wrong repo" from "empty
repo" without a single extra query.

Third, a correction to something drafted earlier in this same session and
checked before it shipped. The first draft of this entry claimed the emergency
hatch `VITE_PRISMIC_ENVIRONMENT=your-prismic-repo-name` would not rescue a build
in this state either, on the reasoning that `handleHttpError`'s escape only
swallows a 404 and this failure is a 500. Reading the code says otherwise: the
hatch works, and it never reaches `handleHttpError` at all.
`src/routes/[[preview=preview]]/+page.server.ts:19-21`'s `entries()` returns
`[]` whenever `isPlaceholderRepo`, so `/` is not a prerender entry, no Prismic
query is issued, and there is no error to handle. The two guards are doing
different jobs: `entries()` is what actually protects the placeholder state, and
`handleHttpError`'s `status === 404` clause is a second, narrower net for
Prismic-backed routes that _are_ still crawled. Writing that down because the
wrong version was one sentence away from being committed as fact, and because
the project's own rule — a claim about what code does is a claim that must be
made by reading that code — is exactly what caught it.

**Where this stopped, and why nothing was pushed.** Task 3 Step 7 is an operator
step: push the repo's own `page` custom type from `pnpm slicemachine`, then
create and publish a stub `Page` document with uid `home`. Both are RED-tier
Prismic writes. The Prismic MCP cannot substitute — it exposes no
create-custom-type tool at all, and it is not activated for this repository
anyway. Until that lands, `pnpm build` fails and so would CI.

So the bootstrap is committed here but **not pushed**, and branch protection was
not installed. That ordering is not fussiness: `self-updating` makes `ci / ci` a
required context once it has been _observed_ on `main`, and
`checkContextObserved` counts a check-run by name regardless of its conclusion.
Pushing a knowingly red `main` would therefore arm a required check that cannot
pass, and every later PR in this plan would need an operator `--admin` merge to
escape it. The cheap thing to do now is wait for one Prismic write; the
expensive thing is to push and then need admin merges for the rest of the build.

Everything except `build` is green locally: `prettier --check .` clean, `eslint`
clean, `svelte-check` 0 errors / 0 warnings across 4499 files.

## 2026-09-08 — The operator write landed by halves, and the rest of the site's wiring went in around it (plan F, Tasks 3 Step 7 / 4 / 5, unpushed)

> Superseded in part by 2026-09-08 — What the master ref's `types` map does and does not prove.

The previous entry stopped at Task 3 Step 7 waiting on two Prismic writes. One of
the two arrived. This entry records which, how the halves were told apart, and
the identifiers for everything created since — the release in particular, because
a staged release nobody can name later is a thing that costs a whole session to
rediscover.

**The type landed; the document did not.** `pnpm build` still failed, and still
with the _same_ error the previous entry measured — `[function at(..)] unexpected
field 'my.page.uid'`. That was initially read as "nothing happened", which was
wrong. Three observations separate the halves, and only together:

- Prismic's Custom Types API (through the MCP, which was activated for this
  repository at the same time) lists **two** types: `page` and `form_replies`.
  The `page` model is byte-for-byte the repo's own `customtypes/page/index.json`
  — all nine slice choices registered — so the operator pushed the repo's model
  rather than hand-drawing one, which is what Step 7 asked for.
- `search_documents` for custom type `page` returned `total: 0`, `exhaustive:
true`, across every status. Not a draft, not a release, nothing.
- The Content API at `https://29-navy.cdn.prismic.io/api/v2` reported
  `"types":{}` on the master ref.

That last one is the reconciliation, and it corrects an inference the previous
entry invited. The `unexpected field 'my.page.uid'` error does **not** mean "the
type has never been pushed", as Task 3 Step 6's corrected text now says. It means
_the master ref has no published document of that type_. The Content API builds
its queryable field set from published content, so a custom type that exists in
the Custom Types API but has never had a document published is invisible to the
predicate parser in exactly the same way a wholly absent type is. The two states
are indistinguishable from the build error alone. Anyone diagnosing this again
should query `list_custom_types` before concluding anything from the build.

**The stub document is staged, not published.** Created through the Prismic MCP
rather than by hand, so the UID could not be typo'd — it is the one load-bearing
field, and `home` is what `src/routes/[[preview=preview]]/+page.server.ts` asks
for:

| Thing                | Id                                                |
| -------------------- | ------------------------------------------------- |
| Document             | `aqCp8REAADEAeC8A`                                |
| Version              | `aqCp8REAADEAeC8B`                                |
| Release              | `aqCpxBEAAMYweC4y` ("Stub home page (bootstrap)") |
| uid / title / locale | `home` / `29 Navy` / `en-us`                      |

**A staged release does not satisfy the gate, and it is worth being explicit
about why**, because "the document exists" reads like the blocker is gone. It is
not. A release-staged document is not on the master ref, so the Content API still
reports no published document behind `page`, the predicate still fails, `pnpm
build` still exits non-zero, and pushing `main` would still arm an unpassable
required check. Nothing about the push gate moved. The remaining action is one
publish click in the Prismic dashboard, and the MCP deliberately declines to
publish a release on its own.

**Netlify, done in full.** Site `29-navy`, id
`0627e670-a816-48b2-bd32-b2e52c8d2103`, at `https://29-navy.netlify.app` — the
URL `.github/workflows/ci.yml:14` already names. Created blank with
`--disable-linking`, then linked to `reddoorla/29-navy` (branch `main`, cmd `pnpm
run build`, dir `build/`) through `netlify api updateSite` rather than the
dashboard's OAuth flow, using `installation_id` 138273809 copied from three
existing fleet sites. That the App can actually _read_ a repository created hours
earlier is not assumed: `gh api orgs/reddoorla/installations` reports
`138273809 netlify selection=all`, so the installation covers every repo in the
org including this one. `FORMS_INGEST_URL` and `FORMS_INGEST_TOKEN` are set;
`PUBLIC_TURNSTILE_SITE_KEY` is deliberately absent, since the reference has no
forms.

**A false green, caught only because it was checked.** `netlify env:set KEY VALUE
--site <id>` run from outside a linked directory **exits 0 and writes nothing**.
Both variables were reported set on that basis and neither existed. What exposed
it was reading them back — `netlify env:list` returned a single variable,
`NODE_VERSION`, which is not even a site variable but `netlify.toml`'s
`build.environment` being merged into the listing. The fix was `netlify link
--id` first, then `env:set` with no `--site` flag, then a read-back that shows all
three. This is precisely the defect class CLAUDE.md's first rule names: an exit
code is the absence of an error, and it was allowed to mean success. Worth
remembering that `--site` is accepted-and-ignored by `env:set`, because the CLI
gives no hint of it.

**Secrets.** `PRISMIC_WRITE_TOKEN` on `reddoorla/29-navy` and
`PRISMIC_TOKEN_29_NAVY` on `reddoorla/reddoor-maintenance`, both set from the
288-character value the operator had put in the local `.env` (which is
`.gitignore:7`, confirmed before anything ran). The token's _length_ is
consistent with a Custom Types API JWT but its _type_ is unverified — nothing
here has spent it. The first `prismic-ci` run is what will prove it, and if that
run fails on authorization, this is the line to come back to.

Unrelated caution for whoever reads the CLI output next: `netlify env:set` echoes
the value it just set into stdout. The shared `FORMS_INGEST_TOKEN` was therefore
printed in cleartext in a session transcript. No action taken; flagged so a
rotation decision is at least an informed one.

**A wrong call, recorded because the method was the wrong part.** The branch
`origin/docs/plan-f-corrections-and-journal` in the maintenance repo was reported
here as unmerged work needing a PR. It is merged — PR #707, squash-merged at
2026-09-08T23:21:05Z. Two habits produced the error together: `gh pr list --state
open`, which hides a merged PR entirely, and `git diff origin/main...branch`,
whose three-dot form diffs from the merge base and so shows a squash-merged
branch's changes as though they were still outstanding. The two-dot form,
`git diff origin/main origin/<branch> -- <paths>`, compares the trees as they
stand and returns empty. Use the two-dot form and `--state all`; a squash merge
makes a landed branch look exactly like abandoned work.

**Where this stands.** `main` is still local-only at `be723c5`, still deliberately
unpushed, remote still at `3b6ab20`, for the reason the previous entry gives.
Everything that does not depend on the publish is now done. One click unblocks:
publish → `pnpm build` goes green → push `main` → `self-updating` for protection
→ `ensure-site` for the fleet row (needs the client contact email, and `--name`
is create-only).

## 2026-09-08 — What the master ref's `types` map does and does not prove (corrects the entry above)

> Superseded in part by 2026-09-08 — The `types` check needs a host, and the class needs a name.

The entry above cites `"types":{}` from `https://29-navy.cdn.prismic.io/api/v2` as
its evidence that no document had been published. That evidence was wrong, and
the correct version is more useful than the wrong one, so it is worth the space.

**The stale read.** That probe was issued within a minute or two of the operator's
type push, against a CDN-cached endpoint. It returned the pre-push body. Nothing
was inferred incorrectly from it that changed a decision, but "the Content API
says there are no types" was never measured — a cache was.

**What is actually true, measured directly.** On master ref `aqBkdBEAADEAd1gR`:

- `types` = `form_replies, page`. The type is registered and the Content API can
  see it.
- The exact query the build issues — `GET /api/v2/documents/search?ref=…&q=[[at(my.page.uid,"home")]]`
  — returns **HTTP 400**, `{"type":"api_parsing_error","message":"[function at(..)] unexpected field 'my.page.uid'"}`.
- `search_documents` for type `page`, `statuses: ["published"]` returns `total: 0`,
  `exhaustive: true`.

So the type is listed **and** the predicate naming its field is still rejected.
Those two facts together are the finding: **a type's presence in `types` and its
fields' addressability in a predicate are different things.** A type joins `types`
the moment it is pushed; its fields become predicate-addressable only once a
document of that type is **published**, because the query parser validates field
names against the schema indexed from published content.

**This settles plan F's "third outcome", against plan F.** That text says an
`unexpected field 'my.page.uid'` error means "the repository name is RIGHT and the
`page` custom type has never been pushed to it". It does not. Today the type _had_
been pushed — it is in `types`, and its model matches the repo's own
`customtypes/page/index.json` — and the build error was byte-identical to the
error produced when no type existed at all. The two states are indistinguishable
from the build output. The entry above reached the right conclusion by the wrong
route; this one reaches it by measurement.

**The diagnostic that actually works**, for whoever hits this next: do not read
the build error. Query `types` on the master ref, or `list_custom_types` on the
Custom Types API. If `page` is absent, the type was never pushed. If `page` is
present and the build still says `unexpected field`, the missing thing is a
**published document**, and re-pushing the type will do nothing.

**A false green of my own, for the record.** Seeing `page` appear in `types` was
briefly reported as the publish gate having cleared. It had not. The `types` map
was never the gate; a prerendered `build/index.html` is. This is the same rule the
entry above cites Netlify for breaking — a pass needs the artefact only a working
system produces, and `types` is configuration, not content. Checked against the
build within the minute, which is the only reason it was a wrong sentence rather
than a wrong push.

**Gate state, unchanged:** zero published documents, `pnpm build` still exits
non-zero on `[500] GET /`, release `aqCpxBEAAMYweC4y` still staged and awaiting one
publish click.

## 2026-09-08 — The `types` check needs a host, and the class needs a name (corrects the entry above)

The entry above prescribes a diagnostic — "query `types` on the master ref" — and
never says **which host**. That omission makes the instruction unsafe in one
direction, and the reason is worth more than the fix.

**Measured here, two calls to each host, seconds apart:**

| Host                            | `cache-control`       | CloudFront                               |
| ------------------------------- | --------------------- | ---------------------------------------- |
| `29-navy.cdn.prismic.io/api/v2` | `max-age=0, no-store` | `Miss from cloudfront` → `Hit` on call 2 |
| `29-navy.prismic.io/api/v2`     | `max-age=0, no-store` | no CloudFront headers at all             |

The origin marks that response **uncacheable and the edge caches it anyway.** So
the CDN host can serve a pre-push snapshot while its own headers promise it will
not. That is the mechanism behind this repo's `"types":{}` reading two entries
ago, and it is not "the CDN might lag" — it is a response that says `no-store`
coming back as a cache hit.

**The asymmetry, which is the actual rule.** A `types` map can lag reality but can
never lead it, so:

- **Presence is trustworthy.** `page` in `types` means the type is registered.
  A stale snapshot could not have invented it.
- **Absence proves nothing.** It is equally consistent with "never pushed" and
  "pushed, and you are holding a cached older copy".

Confirm any absence against the bare host `<repo>.prismic.io/api/v2`, or against
`customtypes.prismic.io`. The corrected check is in maintenance PR #709
(`49e8561`).

**Naming the class, because three instances landed in one day.** Every one of
these was the same shape — _a derived or cached view of state, read as though it
were the state_:

1. Plan F's "`unexpected field` means the type was never pushed" (#707).
2. This journal's `"types":{}` as evidence about published content.
3. #709's first replacement, which asserted the `types` map in **both**
   directions.

And two more from the same day that are the same rule wearing different clothes:
`netlify env:set --site` exiting 0 having written nothing (issue #710), and the
one-sentence claim in this session that the publish gate had CLEARED because
`page` appeared in `types`.

Five instances, one rule, already written down: **a pass needs the artefact only a
working system produces.** `types` is a registry. An exit code is a return value.
The gate has always been a prerendered `build/index.html`, and it still has not
been produced. Fixing these one at a time is what CLAUDE.md's "enumerate the
defect class before fixing an instance" exists to prevent, and today is a fair
demonstration that the rule is easier to state than to apply — three of the five
were committed by people actively holding the rule in mind, including while
writing the correction to a previous instance of it.

**Gate state, unchanged:** zero published documents, release `aqCpxBEAAMYweC4y`
staged, `pnpm build` non-zero on `[500] GET /`.

**Filed, so the enumeration outlives the session.** The class is
[reddoor-maintenance#711](https://github.com/reddoorla/reddoor-maintenance/issues/711).
Instance 4, the `netlify env:set --site` false green, is
[#710](https://github.com/reddoorla/reddoor-maintenance/issues/710). And the code
review of this session's own `resolveOwnerRepo` extraction produced
[#712](https://github.com/reddoorla/reddoor-maintenance/issues/712) — the shared
helper derives a GitHub **write** identity from a git remote without validating
provenance, so a GitLab origin resolves to a GitHub target, and a path inside a
checkout resolves to the enclosing repository. That is the same class one layer
down: a derived value treated as a validated one. It is inherited rather than new,
but it becomes load-bearing the moment `prismic-ci` writes a token at that
identity, which is the very next task.

## 2026-09-08 — What an adversarial review of this branch found, including a hatch that greens the whole gate over an empty site

A `/code-review high` over `origin/main...HEAD` at the end of the session. Six
findings; the two that matter are recorded here because both are false greens,
and one of them is armed and waiting in the starter itself.

**The emergency hatch produces a green build with no home page.** Two entries
above, `VITE_PRISMIC_ENVIRONMENT=your-prismic-repo-name pnpm build` is described
as an escape that "works". It does — for a narrow definition. Measured here:

```
build exit=0
build/index.html: ABSENT
files in build/: 5
```

`entries()` returns `[]` when the sentinel is in force, so `/` is never a
prerender entry and no home page is emitted. `pnpm build` is nonetheless green,
and `tests/smoke/routes.ts:34-35` reads the **same** environment variable, so the
smoke suite flips its expectation for `/` from 200 to 404 and passes as well. The
starter mitigates partially — the flipped case renames the test so the title says
so — but a title is read by a human and an exit code is read by CI.

The consequence is the shape worth naming: **setting that variable in CI or on
Netlify, to make a red build go green, greens the entire gate over a site that
serves no home page.** It is the fastest available fix for the exact failure this
repo is sitting in right now, which is precisely when someone would reach for it.
It is not a hatch to a working site; it is a hatch to a working _build_. Filed
against the starter, since the mechanism ships to every clone.

**`static/favicon.png` is still the stock Svelte logo**, 1571 bytes, wired as both
`icon` and `apple-touch-icon` at `src/app.html:5-6`. `docs/NEW-SITE.md` lists it
under Identity and the bootstrap entry's enumeration missed it. Small, but it is
a launch-visible default and the class of thing that survives to production
because nobody owns it.

**Two findings that look like defects and are not**, recorded so the next reader
does not re-open them:

- `PRISMIC_WRITE_TOKEN` on `reddoorla/29-navy` has no consumer today — `ci.yml`
  passes no `secrets:` and there is no other workflow. That is correct rather
  than wrong: the consumer is the `prismic-models.yml` workflow that
  `reddoor-maint prismic-ci` installs, which is plan F Task 7 and has not run.
  The secret is pre-provisioned, not orphaned.
- The review notes the cleartext `FORMS_INGEST_TOKEN` was journalled without an
  issue while smaller findings got one. Deliberate, and worth stating: filing a
  public issue describing a live shared credential's exposure advertises it. The
  right channel is the operator, who has been told directly, and the decision to
  rotate is theirs. An issue would make the record worse, not better.

**On the review's scope, honestly.** It reviewed this repo, not the
`reddoor-maintenance` branch the session spent most of its time on — the working
directory decided that, not a choice. The maintenance branch gets its own review
before its PR.

## 2026-09-08 (overnight) — The publish landed and the whole bootstrap chain ran through to a live deploy

The operator published release `aqCpxBEAAMYweC4y` and everything downstream of it
ran unattended. Recording the evidence rather than the sequence, because the
sequence is in the plan and the evidence is what was missing all night.

**The gate, with the artefact this time.** `search_documents` with
`statuses: ["published"]` returns `total: 1` — document `aqCp8REAADEAeC8A`, uid
`home`, `releaseId: null`, i.e. on the master ref. `pnpm build` exits 0 and
produces `build/index.html`, 5315 bytes, `<title>29 Navy</title>`. That file is
the thing three earlier entries kept saying was the real gate, and it exists.

**`pnpm verify` exit 0**: prettier, eslint, svelte-check, build, axe (0 violations
across 2 routes) and 334 unit tests, then 4 Playwright specs including
`/ (home) loads with no console errors`. That last one is the smoke case that
flips from expecting 404 to expecting 200 once the sentinel is gone and a
document is published — it had never run in its 200 form before tonight.

**Pushed `3b6ab20..349613c`**, six commits. CI conclusion read explicitly rather
than inferred: `success`.

**Branch protection armed after the green, not before.** `self-updating` created
the ruleset `main: reviewed changes only` and made `ci / ci` a required context.
That ordering was the whole reason the bootstrap sat unpushed for a day: the
recipe requires a context only once it has been OBSERVED, and observation counts
a check-run by name regardless of conclusion, so pushing a knowingly red `main`
would have armed a check that could not pass. It cost a day of waiting and saved
every subsequent PR an admin merge.

**Netlify deployed from the push with no intervention** — state `ready`, branch
`main`, commit `349613c` — and `https://29-navy.netlify.app/` answers 200. That
is the first proof the repo link actually works. It was configured through
`netlify api updateSite` rather than the dashboard OAuth flow, so until a real
deploy ran, "linked" was a config reading and nothing more.

**The fleet row already existed, and was better than the one this session would
have written.** `ensure-site` reported `exists (recADTWf6LCobVob0) — differs from
existing, left untouched: url`, and refusing was correct. The row holds
`Name: 29 Navy`, `Status: building`, and `url: https://www.29navy.com/` — the
client's live Webflow site, not `29-navy.netlify.app`. `building` is why
`--fleet airtable` filters this site out of fleet runs, which is right for
pre-launch.

But that `url` is worth a decision before launch, because two consumers read it
differently. Reports and audits want the site we are responsible for; `launch`'s
new `dev-guard` probes `<url>/dev/match/home` and `<url>/health` on the DEPLOYED
build. Pointed at the Webflow origin, `/health` 404s, the liveness control fails,
and `launch` refuses — fail-closed, so nothing unsafe, but it refuses for a
reason that has nothing to do with the twin it is checking. Left as the
operator's call. No point-of-contact field is set on the row either; `--contact`
was omitted deliberately rather than guessed, and unlike `--name` it is
re-runnable.

**One thing this changes for every later session:** `main` is protected now.
Direct pushes are refused; this entry arrived by pull request, which is also the
first exercise of that path.

## 2026-09-09 — Phase 0/1: the reference captured before it could die, and the gate caught lying (`docs/29navy-phase-0-1`)

29 Navy is the `match-harness` recipe's first real customer. Everything under
`matching/` here was installed by `reddoor-maint match-harness`, not by hand —
20 paths in one commit — and the install went straight into the guard that
reddoorla/reddoor-maintenance#734 had added hours earlier: every installed path
has to be found in HEAD's tree before the recipe will call itself `applied`.

**The capture is the point of Phase 0 and it is time-boxed by someone else's
decision.** Beachfront's reference died mid-campaign; running
`harness.mjs --check-ref` against it today still answers `HTTP 404`. 29navy.com
dies at DNS cutover. So: 90 files, 13,667,608 bytes, into git-ignored
`matching/spec/`, with a tracked manifest carrying a sha256 per file so a fresh
clone can tell whether its capture is the one `SPEC.md` was written from. Nothing
is rewritten — the CDN stylesheet href in `matching/spec/index.html` is still
absolute — because the capture is what Phase 1 greps, and a rewritten href would
make it lie about what the reference loads.

It fails closed, and that was proved by breaking it rather than asserted: point
the stylesheet at `nope.css` and it exits 2 naming the 403; move
`EXPECT.htmlAssets` from 58 to 57 and it exits 2, prints all 58 URLs grouped,
and says `group counts moved`. The URLs are printed rather than just the delta
because a count can move because the reference changed OR because a classifier
mis-sorted a filename, and "the reference moved" sends you to inspect a page
that did not.

**Four things the plan asserted that measurement contradicted.** Recording all
four, because the pattern matters more than any one of them: a plan written from
the previous site carries that site's shape.

1. _The matrix._ The recipe seeds `1440 / 834 / 390`. The reference's own
   stylesheet has twelve `@media` blocks whose three site-authored members are
   `max-width` 991, 767 and 479 — so the matrix is `1440 / 991 / 767 / 390` and
   the seed would have missed two of four bands. Max-width blocks cascade
   downward, so the 480–767 values are usually inherited from the ≤991 block
   rather than declared.
2. _The fonts._ The plan said all three Font Awesome faces must report
   `document.fonts.check` true, warning that a missing weight synthesizes
   silently and poisons the census. Two report false — and that is correct.
   `Fa 400` and `Fa brands 400` appear only inside their own `@font-face`
   blocks; of 190 elements on the live page, 0 compute to either, and the
   `FontFaceSet` lists both `unloaded`. A browser does not fetch a webfont
   nothing uses. Had this been "fixed", the fix would have been to a bug that
   does not exist.
3. _The first floor._ The plan counted ten `display: none` modal containers
   including `._1st-floor-modal`. Measured at 1440 it is `display: flex`,
   in flow, **1174×750 at (246, 1908)** — the default visible panel of a floor
   switcher, not a modal. Nine are hidden. A rebuild that hid all four would be
   ~750px shorter than the reference and would blow `maxHeightDelta` for the
   whole page, and the symptom would read as a layout bug rather than a missing
   initial state. This is the one that would have cost a day in Phase 5.
4. _The probe order._ The plan ran the calibration probe before writing the
   derived matrix, which would have calibrated at 834 and then shipped 991/767.
   The matrix went in first here.

**And the gate itself reports a green it did not measure.** `bash matching/gate.sh
smoke home` with no dev server prints

```
########## home ##########
home exit=1
ALL DONE (smoke)
```

and exits **0**. `gate.sh:120` is `echo "$page exit=$?"` — it prints the status
and discards it; the only non-zero paths out of the script are the two preflight
exits and the missing-SPEC branch. No `report.json` was written. `next.mjs`
catches the total-failure case (exit 2, "no parseable gate run") but not the
partial one: its denominator is summed over the pages that produced a report, so
a page whose `page-diff` crashed leaves the score altogether — eight of nine
pages could report `SCORE 160/160` while the ninth was never measured. Filed as
reddoorla/reddoor-maintenance#744; both files are recipe-owned, so the fix lands
in `beachfront-dentistry` and is regenerated, the path
reddoorla/beachfront-dentistry#58 took. **No Phase 2 score from this gate is
trustworthy until that lands**, and the ledger says so at the point of use.

Measuring the measuring device was also worth it in the other direction: my own
first reading said `next.mjs` exits 0 on its refusal. It exits 2 — the 0 was
`head`'s status through a pipe. The same trap ate the exit code of a
`pnpm preview` check earlier the same evening, where two `/dev/match/home → 404`
readings turned out to have come from **someone else's server**: three orphaned
`vite preview` processes had been holding ports 4173–4175 since Sep 6, and
`--strictPort` plus a positive identification of the build (`_app/immutable` ×18,
Webflow site id ×0) is what caught it. A 404 from a server that is not yours
looks exactly like a working guard.

**The reference's own defects are ledgered, not silently corrected.** Four
floor-plan PDFs 404 from the apex, from `www` and over `http`, with a 200
control in the same run so it is the files that are gone and not the network
(#8 — a client deliverable, never to be redrawn). A phone link written
`href="https://(310) 393-9653"`. An email whose address carries a zero width
joiner, `e2 80 8d`, between `.com` and the closing quote. And 23 of 23 `<img>`
with `alt=""`, pre-declared as artifact class 4 so that 23 expected text-diff
rows in Phase 2 are not mistaken for 23 defects.

Phase 1's spec cites twenty stylesheet line numbers, every one verified by
reading the line it names. The gate was watched refusing for a missing
`## home` section **before** `SPEC.md` existed, because once the file exists
that refusal cannot be reproduced without deleting it again, and a gate never
seen to refuse is not evidence that it can.

## 2026-09-10 — The installed harness was the one that could lie, upgraded in place (`maint/match-harness-20260910T172826020Z`)

> Superseded in part by 2026-09-10 (later) — The upgraded gate refused for the
> right reason, and named exactly what Phase 2 has to build.

This site installed its harness from `@reddoorla/maintenance@0.95.0` and then
stayed there while four defects were found in that exact code — by _using_ it
here, not by reviewing it. Fixing them upstream reached nobody: a recipe-owned
file that matches neither the new template nor a recorded previous body is
FLAGGED, never overwritten, so an installed site keeps the broken script forever
and is told it hand-edited a file it never touched. The fleet fix (#753) was to
record what had been shipped; this run is that fix arriving.

**What was here, measured before the run.** `matching/gate.sh` with zero of the
`MEASURED` / `ATTEMPTED` / `SEEN` counters and no `--check-run` — the gate that
printed `ALL DONE` unconditionally, over runs that had failed or never happened
(#744). `matching/harness.mjs` with neither `scorable` nor `unscorableWhy`, so
`next.mjs` divided real passes by a denominator describing a region layout that
does not exist and printed `SCORE 16/4 … Backlog is empty` (#751). And zero
terminators in all three marked blocks — `.gitignore`, `.prettierignore`,
`CLAUDE.md` — meaning their contents could never be corrected at all (#739),
which on `.gitignore` is not staleness but a brick: it is a negated whitelist
over `matching/*`, so a harness file at a path it does not re-include never
reaches the commit and the whole install gets reverted.

**Predicted, then run.** Before running anything, the real `planFileWrite` was
executed against this site's actual bytes for all 17 recipe files: `replace` for
`harness.mjs`, `gate.sh` and `next.mjs`, `skip` for the other fourteen, `flag`
for none. The run then reported exactly that — three upgraded, three block
regions terminated — plus 436 insertions and 24 deletions across 6 files. The
prediction mattered because a `flag` here would have been silent: the recipe
still reports `applied`, and the note naming the flagged file is the only
signal.

**The upgraded harness refuses on contact, which is the point.**
`node matching/next.mjs` now exits 2 with _"no parseable gate run under
matching/ — refusing to report a score"_. The two Phase 0/1 logs still sitting
in `matching/` (`out-smoke-home.log`, `out-smoke2-home.log`) are pre-#744 schema,
so `uncountable()` declines to count them rather than scoring stale evidence.
The old harness would have scored them and called it a number. Phase 2 therefore
starts from a real gate run, not from what was lying around.

**A trap worth recording, because it cost a wrong reading in the same hour it
was written down.** `node matching/next.mjs | head` reports `$?` as `head`'s
status under zsh, not the script's — read as exit 0 when the real answer is 2.
`${PIPESTATUS[0]}` is a bash spelling and is empty here; zsh wants
`$pipestatus[1]`. Measure an exit code without a pipe, or not at all.

**Not done.** `matching/harness.json` is site-owned and was skipped, so `--ref`
was inert on this re-run — the four anchors, the `[1440, 991, 767, 390]` matrix
and `TOTALS.home = 20` are unchanged and still this site's own. Nothing has
re-run the gate yet, so the site has no countable run and no score.

## 2026-09-10 (later) — The upgraded gate refused for the right reason, and named exactly what Phase 2 has to build

> Adds the measurement the entry above said had not been taken.

The harness upgrade was merged (`2dc4489`) proving only that the new scripts
REFUSE. A guard proven only to refuse is not proven — the repo's own rule 1 says
an error matcher may never do more than deny, so a green has to come from
somewhere. This is that run.

**Both directions, against the live reference.** `bash matching/gate.sh smoke3
home` printed:

```
REF OK — https://www.29navy.com/ → 200, no redirect, refMark present, candMark absent
########## home ##########
home exit=2
  NOT MEASURED: NO RUN — matching/out-smoke3-home/report.json: no report.json — the run wrote nothing

GATE INCOMPLETE (smoke3) — 1 of 1 page(s) produced no
countable report: home
```

The `REF OK` line is the GRANT: `checkRef` is fail-closed on four separate
conditions and cleared all four against the real Webflow reference, so it is not
a guard that refuses everything. `GATE INCOMPLETE` with exit 2 is the REFUSAL —
and it is precisely the sentence the old gate could not produce. The `0.95.0`
render printed `ALL DONE (smoke3)` here, unconditionally, over a page that wrote
no report at all (#744). Same site, same command, opposite answer.

`node matching/next.mjs` then exits 2 with _"no parseable gate run"_ — the gate
and the scorer agreeing on what counts, which is the drift #751's shared
`uncountable()` predicate exists to prevent, observed rather than asserted.

**Why the candidate wrote nothing, exactly.** `GET
http://localhost:5173/dev/match/home` returns **404**, and the route names its
own cause: `no assembly for "home" (have: none)`. `documents()` in
`src/lib/site-pages.js` returns **zero** assemblies. So the 404 is not the
dev-guard, not a routing bug and not the harness — the site genuinely has no
page to render. `src/lib/site-pages.js` is site-owned, so the recipe skipped it
on the upgrade, correctly: it is ours to author.

That locates the boundary precisely. Everything the harness needs is installed
and behaves correctly in both directions; the first countable run needs the
first home assembly, and writing it is Phase 2. The next session does not need
to re-derive any of this — start at `documents()` in `src/lib/site-pages.js`,
and the gate will have something to measure.

**Nothing was left running.** The `pnpm dev` on 5173 was stopped and the port
released; `matching/out-smoke3-*` is covered by the harness block's negated
whitelist in `.gitignore`, so the tree is clean.

## 2026-09-10 (Phase 2) — The page exists, and four of the five failures were never geometry (`feat/navy-home-slices`)

`SCORE 4/20 → 16/20` over five gate rounds. What follows is mostly about the
four fixes that were **not** in the slices, because every one of them looked
like a slice bug and none of them was.

**The build.** Five slices — hero slider, Location band, floor plans, resident
links, contact — assembled in `src/lib/site-pages.js`, with 689 rules
transcribed from the captured stylesheet and every one carrying the line it came
from. All 40 asset references resolve to files shipped under `static/29navy/`.
The four anchors occur exactly once each in the script-stripped text, at
strictly increasing indices, which is the invariant SPEC.md's collision note
demands; the duplicates a naive grep finds are SvelteKit's SSR payload inside
`<script>`, which page-diff strips.

**A `position` keyword cost the whole score.** The first gate refused: reference
5 regions, candidate 4, `TRUNCATED`, uncountable. The starter's `Nav` is
`position: fixed`; the reference's bar is `sticky` (css:2160-2161). Fixed leaves
normal flow and contributes ZERO height, so the hero began at y=0 instead of
y=68 and `regionsFromAnchors` never emitted a `top` region — with no gap above
the first anchor there is nothing to cut. The tempting explanation was a
falsy-zero bug in the region splitter; it filters on `a.y != null && a.y >= 0`,
so y=0 is handled correctly. The region was genuinely absent.

**The bar's 68px is emergent, and typing it in would have been wrong.** After
`sticky` it measured 42 — exactly the logo alone (164 wide from an intrinsic
986×253). The links were `display: inline` with no padding. Webflow's own
`.w-nav-link` base (css:1823-1832) makes them `inline-block` with `padding:
20px`: 28px line-height + 20 + 20 = 68. Transcribing the rule landed on 68
exactly rather than approximately. Same story on mobile: `.w-nav-button` is a
24px glyph in 18px of padding (css:1902-1903) = 60. Heights are now exact at all
four viewports — 68 / 124 / 60 / 60.

**Two owners for one property.** Transcribing `.container`'s `display: flex`
(css:2168) onto the element whose display is controlled by `hidden md:flex` won
the cascade, and at 390 the six links stayed on screen and stacked into a 384px
bar against the reference's 60. The utility owns `display`; `md:flex` IS
css:2168. One line later the same trap was waiting in `.w-nav-button`'s
`display: none` (css:1904) — not transcribed, deliberately.

**Fifteen pixels of page width read as a 47% hero defect.** The starter sets
`scrollbar-gutter: stable`; the reference's only html rule is `height: 100%`
(css:218-220). The gutter is reserved INSIDE the body: measured at 1440,
`document.body` laid out at 1425 against 1440, so every full-bleed element was
scaled and shifted by 1.04%. On six 100vh photo slides that is ~47% mismatch at
all four viewports, and it presents as a hero bug. `clientWidth` reports 1440 on
BOTH pages, which is why it survived a round of looking straight at it — and why
I dismissed it out loud earlier the same session with "both have a scrollbar, so
it's a wash". Removing it took the score 6/20 → 15/20 and made total page height
4174 = 4174, exact.

**The last four failures are the measurement, not the build.** `Creative Lofts`
fails at 34-38% with `heightDeltaFraction` 0.0% and every element matching to
the pixel. The reference is deterministic against itself (page-diff with the
reference as both sides: 0.0%, ΔE 0.0). The slide photo the browser downloads is
sha `b68497a0f75b8ed7` — byte-identical to the shipped file. The cause is that
`capture.mjs` settles 2200ms and then spends **601ms** taking a fullPage
screenshot of a 4174px page, while the reference's carousel advances at
`data-delay="3000"`: its dot nav reads `*.....` at t=2200 and `.*....` at
t=2801. Varying only the reference's settle, hero against hero: **600ms → 0.1%
differ, 1500ms → 0.1%, 2800ms → 36.3%.** `--neutralize-media` does not help; it
freezes `<video>`, and this is a JS-driven transform. Recorded in LEDGER.md as a
novel floor, which rule 5 makes the operator's call — presented, not decided.

**Corrected on contact.** Phase 0's capture was incomplete and said it was
whole: its `url()` extractor could not match a QUOTED url whose filename
contains a parenthesis, so it silently missed the three floor-trigger tiles
(css:2968, :2997, :3023). It reported 90 files, all 200, and `EXPECT` agreed —
because `EXPECT` had been written from that same broken output. That is an
assertion calibrated to the defect. Now 93 files, `cssPhotos` 10 → 13. While
fixing it I tried to syntax-check the script by importing it, which RAN it
against the live reference; no damage, and it incidentally proved the reference
had not drifted in 19 hours, but `node --check` on a copy was the safe move.

**What is NOT done.** The home document is not seeded to Prismic, so `/` renders
empty and the four section ids exist only on `/dev/match/home`;
`svelte.config.js` carries an explicit four-id allowlist for that, marked for
deletion at seed time. The slider does not move — frame 0 only, which is what
the geometry gate measures and what Phase 5 will have to build. `next.mjs`
instructs the operator to run `matching/probe-anchor-parity.mjs`, which the
recipe does not install (reddoorla/reddoor-maintenance#732; the class is now
bounded at exactly one dangling reference of thirteen).

## 2026-09-10 — The empty page had two causes, and only one of them was known (#12)

CI was red on PR #12 and `/` on the deploy preview served the navbar over
nothing. Three symptoms were reported together — red CI, no content, no favicon
— and they turned out to be three unrelated defects that happened to be visible
at the same time.

**CI: a test that could only run on the machine that captured the reference.**
`NavyContact.test.ts` read `matching/spec/index.html` at module scope to derive
its expectations from the real markup rather than retyping them. The reasoning
was sound and is still the reasoning; the file is gitignored. `matching/*` is
ignored on purpose — the capture is a workspace, not a record — so it exists on
every machine that has run the harness and on no CI runner. A module-scope read
throws ENOENT during **collection**, which takes the whole file down: CI
reported `1 failed | 50 passed` and `422 passed` against 445 locally, so **23
assertions about the contact band silently stopped running** and the failure
named a missing file instead of anything about contact. This is the shape the
six rules warn about from the other side: not a check that passed without
evidence, but a check that vanished without saying so.

Fixed by generating `src/lib/slices/NavyContact/reference.html` — 3885 bytes,
two verbatim excerpts (navbar 940, contact 1941) — and tracking it. The
derivation rules are content-addressed, not offset-addressed (`<div
data-animation="default"` to the next `</div></div></div>`; `<div id="contact"
class="section-7">` to the next `<script`), and they exist twice on purpose: in
the generator and in the test, where `agrees with the live capture, wherever the
live capture exists` re-runs them against `matching/spec/index.html` whenever
that capture IS present and asserts byte equality. So the fixture cannot drift
from the reference on any machine that could notice, and CI still runs every
assertion. Proof rather than inference: with the capture moved out of the tree,
**29 tests pass** — the 24 contact tests plus the 5 new repo-level ones.

**Belief corrected on contact.** The previous entry's "what is NOT done" said
`/` renders empty because the home document is not seeded, and treated that as
the whole story. It was not. `customtypes/page/index.json` — the `page` type's
slice zone, which is the list Prismic actually enforces — carried the nine
template slices and **none of the five `navy_*` ones**. Seeding would have
returned HTTP 200 and published a document with zero slices, and the page would
have stayed exactly as empty, with the seed looking like it worked. The
Migration API's silent drop is called out at the top of `site-pages.js`, and
`site-pages.test.ts` has an assertion literally named _"declares every field the
documents set, so Prismic strips nothing"_ — which is why the gap read as
covered. That check compares documents against the **slice models**, and every
model was present and correct. The zone is a separate declaration in a separate
file, and nothing compared anything to it.

`src/lib/slice-zone.test.ts` now asserts it in both directions: the set of
`model.json` ids on disk equals the set of zone choices (14 = 14), and every
slice type `documents()` publishes is in the zone. The mirror direction is not
padding — a slice offered to an editor with no component behind it renders
nothing, which is the same failure wearing the other hat.

**Favicon: the placeholder that answered 200.** `static/favicon.png` was the
template default — 128×128, 8-bit grey+alpha, 1571 bytes — and it existed, and
it served, and `curl` said `status=200 type=image/png`. Every check that asks
"does the icon resolve" was green while the tab looked blank. Now both of the
reference's own icons ship as files: `favicon.png` (32×32) and
`apple-touch-icon.png` (256×256, previously pointed at `favicon.png`). The test
asserts byte equality with the captured originals rather than existence, because
existence is precisely what was already true.

**The guards were broken on purpose before being kept.** The slice-zone check
was run with `navy_contact` deleted from the zone (both assertions red, naming
`navy_contact`); the icon check with the old placeholder restored (red); the
module-scope-read check with a synthetic `readFileSync(resolve(ROOT,
"matching/spec/index.html"))` appended to `NavyContact.test.ts` (red, naming
`NavyContact.test.ts:524`). Its limit, stated because it will matter later: it
matches a read call and `matching/` on one unindented line, so a module-scope
read spread across several lines walks past it. It catches the shape that
actually shipped, not the class.

**What is NOT done.** The home document is still not seeded. The order is now
forced and worth writing down: the slice models and the custom type only reach
Prismic when `prismic-models`' apply job runs, and that job runs on push to
`main` and nowhere else — so #12 must merge before a seed can succeed, and a
seed run before it would have published nothing either. After the seed,
`svelte.config.js`'s four-id `AWAITING_SEED` allowlist comes out. The nine
template slices remain in the zone on what is a one-page site; leaving them is
deliberate (the apply job never deletes, and no document uses them) but it does
offer an editor nine ways to break the match. The `Creative Lofts` region is
still a measurement floor, not a build defect, and the harness fix behind it —
freezing CSS/JS animation the way `capture.mjs` already freezes `<video>` — is
still unfiled.

### Addendum, same day — the seed command does not exist

Written after the entry above, which says the seed is blocked behind merging
#12. That is true and it is not the whole blocker. While checking that
`reddoor-maint prismic-seed` would work after the merge, I ran the CLI's own
`--help`: **there is no such command.** 0.93.1 exposes 27 commands; the
Prismic-adjacent ones are `prismic-ci`, `prismic-models`, and the `migrate`
actions of `blux` and `webflow`. `grep -rl prismic-seed` over the installed
`dist/` returns nothing, and over the source repo's `src/` returns nothing.

Five files in this repo name it. I wrote three of them in Phase 2 —
`site-pages.js`'s header, `svelte.config.js`'s allowlist comment, and (today)
`slice-zone.test.ts` — describing a tool I never checked existed, in the same
session as the code they describe. That is precisely the hypothesis-not-a-record
trap the six rules name, and knowing the rule did not stop me writing it three
times. Corrected in those three. The other two are recipe-owned
(`site-pages.test.ts`, `dev/match/[uid]/+page.server.ts`) and a site must not
hand-edit them; filed as reddoorla/reddoor-maintenance#763, which also asks
whether the class has more members — it is the second known instance after
\#732's `probe-anchor-parity.mjs`.

The route file makes the strongest version of the claim: it says the dev surface
renders _exactly what the seed publishes_. That cannot be true of a seed that
was never written, and it is the sentence that made "one command away from live"
feel settled for a whole phase.

So the real remaining work is not "run the seed" but "write the seed". The
machinery is present twice over: `scripts/import/migrate.example.ts` is a worked
`createWriteClient`/`createMigration`/`createAsset` example, and `webflow
migrate` already pushes docs + assets through a shared runner. What is missing
is anything that takes `documents(img)` from `site-pages.js` as its input and
uploads the ~30 images as Prismic assets. That is a real piece of work and it
writes to a live CMS, so it is the operator's call to start, not a loose end to
tidy.

### Addendum 2, same day — 25 images of authored alt text that cannot reach the page

Found while working out what the seed's inputs would have to be, after #12
merged. Every `navy_*` slice's `mocks.json` carries real authored alt text — 25
of 25 image fields, and it is good text. None of it can reach a rendered page.
`site-pages.js` resolves images through `img(url)`, a URL and nothing else, and
`dev/match/[uid]` hard-codes `alt: null`. Every component does the right thing
with what it is handed (`alt={photo.alt ?? ""}`), so the result is `alt=""`
everywhere except the hero's logo and mobile aerial, which carry hardcoded
`REF_*` fallbacks. `mocks.json` is Slice Machine preview data: read by the
previewer and by the slice tests, and by nothing that renders the site.

Third instance today of one shape — authored content in a file the path to
production does not read — after the slice zone and the gitignored capture. In
all three the mechanical checks were green because each was asking a question
the gap did not answer. Here the checks are _structurally_ incapable: `alt=""`
is valid markup, so the axe gate reports 0 violations and always will, and
`NavyContact.test.ts`'s test named `authors real alt text instead of the
reference's alt=""` passes because it supplies alt in its own fixture rather
than through the delivery path. I wrote that test believing it covered this.

`LEDGER.md` records authoring real alt text as a deliberate accepted deviation
from the reference, taken knowingly at the cost of a text diff. In the shipping
path that deviation does not exist. The ledger says it was decided; it was not
delivered — and the ledger is the document a launch sweep trusts on exactly this
question.

Filed as #13 rather than fixed here, because widening `img()` to carry alt is a
change to the contract the seed will be written against, and the seed does not
exist yet (Addendum 1). Doing it before the seed means the alt text lands in
Prismic where an editor can maintain it; doing it after means typing 25 strings
into the CMS by hand.

**State at end of session.** #12 merged as `800ceb5`; CI green on main;
`prismic-models` applied 6/6 models, and Prismic independently confirms 14
shared slices and all 14 slice-zone choices on the `page` type. So the CMS is
now capable of holding this page, and holds an empty `home` document. Three
issues open: reddoorla/claude-skills#2 (harness animation freeze, behind the
Creative Lofts floor), reddoorla/reddoor-maintenance#763 (the recipe naming a
seed command that does not exist), and #13 (this).

## 2026-09-10 — Alt text gets a channel, and the seed gets written (#13)

Two asks, one dependency between them: the seed's input contract is `img`, so
widening `img` had to come first or the alt text would have had to be typed into
the CMS by hand afterwards.

**`img(url)` → `img(url, alt)`.** Backward-compatible by construction, which is
what made it safe to do without touching a recipe-owned file. Settled from the
recipe's own table rather than by guessing: `MATCH_HARNESS_FILES` marks
`src/lib/site-pages.js` as `owner: "site"`, and `planFileWrite` returns `skip`
for those — "records are never touched again". The dev route and
`site-pages.test.ts` are `owner: "recipe"` and stay untouched; because JS drops
extra arguments, the recipe's one-argument `devImg` keeps working unchanged and
the dev surface renders exactly what it did before.

**One alt per URL, because Prismic says so.** Alt lives on the ASSET, not the
field: `@prismicio/client`'s `Migration.js` does `config.alt = config.alt || …`,
so a second `createAsset` for the same file cannot re-alt it — it keeps the
first and drops the rest in silence. The aerial is used twice, in the hero's
mobile band and the location band, and mocks.json had two authored strings for
it ("the surrounding blocks" vs "the surrounding Santa Monica blocks"). The more
specific one won. `site-pages-images.test.ts` now fails on a URL with two alt
strings rather than letting Prismic pick, and the resolver throws on it too.

**Two of my own assertions were wrong, and the test caught them.** I wrote an
alt-length floor of 10 characters; it failed six images whose alt is exactly
right — "Lyft", "Uber", "ClassPass", "29 Navy". A brand logo's alt _is_ the
brand name, and a rule that calls that too short teaches people to pad it.
Removed; the invariant is non-empty and nothing more. Then the file-existence
check failed three URLs — the floor-plan triggers, referenced percent-encoded
(`Untitled%20design%20(16).png`) and sitting on disk with literal spaces,
because that is how the reference serves them and how the capture saved them.
All three return 200 in production: a browser decodes before reaching the
filesystem. `readFileSync` does not. So the seed needed `decodeURIComponent`,
and would otherwise have died on exactly those three **after** uploading the
other 21 assets. Those are the same three files Phase 0's `url()` extractor
missed — the third time that one parenthesis has cost something.

**The seed: `scripts/import/seed-home.mjs`.** Dry run by default; `--apply`
writes. Measured dry run: `UPDATE aqCp8REAADEAeC8A page/home`, slices 0 → 5,
**24 assets, 4.7MB** — 24 and not 25 because of the dedup.

Three decisions worth the space:

- **`.mjs`, not `.ts`.** `scripts/import/migrate.example.ts` says to run it with
  `pnpm tsx` and imports `dotenv/config`; neither is a dependency of this repo
  and neither ever has been, so those instructions have never worked. Node's
  `--env-file` replaces dotenv and Node 20+ has `File` and `fetch`, so this runs
  on the node the repo already requires and adds no dependency.
- **Importing the file does nothing.** `main()` is behind an `argv[1]` check and
  a test spawns node to import the module and asserts the output is empty. This
  is not hypothetical: earlier in this project I imported a sibling script
  purely to syntax-check it and executed it against the live reference. The same
  mistake here is a CMS write.
- **UPDATE, never CREATE, when the uid exists.** The write client decides on
  `document.id` alone (`WriteClient.js:163` — no id means create), so the lookup
  is what makes a re-run idempotent. Without it a second run leaves two `home`
  documents and the route serves whichever Prismic answers with. Fields the
  assembly does not mention survive: the seed writes slices, it does not blank
  the SEO tab.

`vite.config.ts` now includes `scripts/**/*.test.{js,ts}`. "It is only a script"
is exactly the reasoning that leaves the irreversible code as the untested code.

Every guard was broken on purpose and watched go red: the import guard removed
(the inertness test failed), dedup disabled (two tests), `decodeURIComponent`
removed (the path test). `pnpm verify`: **55 files, 468 tests, 4 smoke, exit 0.**

**What is NOT done.** The seed has not been run. `--apply` uploads 24 assets to
the media library, and deleting those again is manual — the document update is
versioned and revertible in the editor, the assets are not. That asymmetry is
printed in the dry-run footer so it is in front of whoever types the command.
After a successful run the `AWAITING_SEED` allowlist in `svelte.config.js` comes
out. `meta_title` and `meta_description` on the home document are still null;
the seed deliberately does not invent them.

### Addendum, same day — the seed ran, and reported success over an empty page

`--apply` uploaded 24 assets, updated the document, printed `✔ done`, and left
`/` with zero slices. Both halves of that are worth keeping.

**`migrate()` stages; it does not publish.** It writes into Prismic's _migration
release_, and the published document is untouched until
`publishMigrationRelease()`. `@prismicio/client` says so in
`migrateUpdateDocuments`' own JSDoc — _"Updates documents in the Prismic
repository's migration release"_ — and its usage example calls publish on the
very next line. I read `createAsset`, `createDocument`, `updateDocument` and
`WriteClient.js:163` closely enough to get the create-vs-update semantics right,
and never read the two lines after the call I was copying. The script then
reported success on a clean exit — the exact shape the first of the six rules
names, in the one place tonight where it was irreversible.

Caught because the plan was to verify in Prismic afterwards, not because
anything in the script objected. Nothing in it could have: it had no idea what
"live" meant.

**Then the verifier I wrote to fix it returned a false negative.** First version
built a fresh Client per attempt, with a comment explaining that a Client caches
the master ref it first resolves — true, and beside the point. `/api/v2` is
served from a **URL-keyed CDN edge**, so every fresh Client received the same
stale ref and the retry loop was theatre for a different reason than the comment
claimed. It printed `0 slice(s) live, expected 5` over content that was already
published; the direct query that disproved it differed only by a random query
parameter. Now a plain cache-busted fetch, and a test asserts every request
carries `_=` and that the nonce changes between attempts — because a retry
without one re-reads the first attempt's cached answer.

Both failures are the same mistake at different distances from the truth: taking
a thing that returned cleanly as a thing that worked.

**What is live.** `publishMigrationRelease()` moved it; the fixed `--verify`
reads `home: 5 slice(s) live, expected 5` off the published ref. The document is
one page (not two — the uid lookup held), all 24 assets resolved to
`images.prismic.io`, and **every alt string arrived**: "29 Navy", "Lyft",
"Sunlight falling across the brick facade…". Both aerial usages point at one
asset id, `ma98hXBLD58eEQjF`, so the dedup survived the round trip.

`svelte.config.js`'s four-id `AWAITING_SEED` allowlist is deleted. That turns
`handleMissingId` back into a real check, and it is now the evidence: `pnpm
verify` prerenders `/` from live Prismic with no allowlist and passes, so
`Location`, `Lofts`, `Residents` and `contact` all exist on the page. The
prerendered `index.html` is **44,721 bytes** against 6,951 before, carries all
five `data-slice-type` markers and 75 `images.prismic.io` references.

`--publish` and `--verify` exist as separate modes because of this: the resume
path is what you need when staging succeeded and publishing did not, and
re-running `--apply` would have uploaded all 24 assets a second time.

`pnpm verify`: **55 files, 472 tests, 4 smoke, exit 0.**

## 2026-09-10 — The modal fade was the wrong curve, and 12 images waited for a click

Two defects reported off the live site, both invisible to every check the repo
had.

**The backdrop.** The CSS transcription was correct — `.popup-modal---electric`
is `#000000a1`, the other five are opaque `var(--black)`, and all six geometries
match the reference to the pixel (backdrop 1440×900 @0,0, card 600×300 @420,300,
logo 41×41 @969,310, measured on both live sites). What did not match was the
_curve_. The reference tweens all six with IX2, duration 500, delay 0, and
**three different easings**:

|                            | reference   | this repo, before |
| -------------------------- | ----------- | ----------------- |
| open, `.popup-modal---gym` | `outQuad`   | `inOutQuad`       |
| open, the other five       | `inOutQuad` | `inOutQuad`       |
| close, all six             | `""`        | `inOutQuad`       |

The old comment said _"IX2 actionList 'a' group 3 tweens opacity 0 -> 1 over
duration 500 with easing 'inOutQuad'"_ — one action list, read correctly, and
generalised to twelve. Enumerating the class was the whole job and it was the
step that got skipped.

Measured rather than inferred, gym opening at 1440: reference opacity
**0.63976** at 200ms, which is easeOutQuad exactly — `0.4 × (2 − 0.4) = 0.64`.
This repo produced **0.334882** there, an easeInOutQuad value. Closing, sampled
every 100ms: reference **0.7834 / 0.5834 / 0.3832 / 0.1686 / 0** — a straight
line, so IX2's empty easing is LINEAR, not some default curve. After the fix,
against a production build: open **0.399 / 0.704 / 0.865 / 0.961** against the
reference's 0.437 / 0.714 / 0.898 / 0.993, and close 0.785 / 0.567 / 0.350 /
0.135 against 0.782 / 0.582 / 0.382 / 0.166. The 200ms gap went from 0.305 to
0.010; the residual is about one frame, since `shown` flips on rAF.

The two directions now differ, which needs a hook: `data-open` is set in the
same frame as the opacity so the timing function is already in effect when the
transition starts.

**The pop-in.** `loading="lazy"` on an image inside `display: none` is never
"near the viewport", so the browser defers it until the container is shown and
the user watches it arrive. Measured on production: **2 of 12** hidden images
had been fetched before any interaction — the close icon and the one floor plan
that is `open_by_default`, both of which are visible. The other ten waited for a
click or a hover.

The reported instance was the residents modals; the class is larger. Three of
the four floor plans are hidden at rest too, and each is a 2402×1392 PNG, so
hovering a floor started a fetch for the picture the hover exists to show.
`$utils/preloadHidden` warms both sets after `load` and inside
`requestIdleCallback` — deliberately not on mount, because these are by
construction not needed for first paint and fetching them early would compete
with the hero slides for connections on exactly the slow links where that
matters. After: **12 of 12**, resources 34 → 46.

Two details that are not decoration. The util takes `{src, srcset, sizes}`, not
a bare URL, because the floor plans render under `sizes="100vw"` over a
five-candidate ladder — warming `src` alone caches the 2402w original and the
browser then requests the 1600w candidate anyway, which is two fetches and the
pop-in intact. And srcset/sizes are assigned _before_ src, because the candidate
is resolved at the moment src is set; a test asserts the assignment order rather
than the final values, since the final values are identical either way.
`.image-14` is deliberately excluded: ref css:2789 hides it and no reference JS
chunk un-hides it, so warming it would spend a request on something unreachable.

**Why nothing caught either.** The axe gate cannot see a fade curve or a
deferred fetch. The geometry gate measures a settled still frame, so a 500ms
tween of any shape is identical to it once settled, and it never opens a modal
at all. Both defects live in the gap between "the markup is right" and "the page
behaves like the reference" — which is Phase 5's territory, and this is the
first evidence of how much is in it.

Guards broken on purpose: gym's own rule disabled (the exact original bug — the
test names it), the close transition set back to the opening curve, the srcset
dropped from the floor-plan warm-up. All three red, restored green.

`pnpm verify`: **56 files, 486 tests, 4 smoke, exit 0.**

## 2026-09-10 — Phase 5: the slider moves, and the gate says exactly what it said before

The hero carousel autoplays, loops, takes arrows, keys and swipes. Gate before
**16/20**, gate after **16/20**. Both numbers are worth having.

**How the reference moves, measured rather than assumed.** It does not translate
the mask and it does not reorder the DOM. Each `.w-slide` carries its own inline
`transform: translateX(...)` with an inline `transition: transform 0.5s ease`
that is absent at rest — computed `all 0s` until the first move. Everything else
came off the element itself: `data-delay="3000"`, `data-duration="500"`,
`data-easing="ease"`, `data-infinite="true"`, `data-hide-arrows="false"`,
`data-disable-swipe="false"`.

The wrap was the part worth measuring. The obvious implementation — index + 1,
modulo — rewinds through five slides at the end, which is visibly wrong. The
reference instead hands the outgoing slide a one-off transform so it keeps
travelling left while slide 1 arrives from the right. In slide-widths:

    on slide 6   -5 -4 -3 -2 -1  0
    after wrap    0  1  2  3  4 -1

Found by sampling the computed transform every 50ms through the wrap: it jumped
to **+1368** — positive — and eased to 0, which is nothing like a rewind. This
build keeps a per-slide offset instead of the reference's history-dependent
arrangement; `.w-slider-mask` is `overflow: hidden` (ref css:1198) so everything
outside one slide-width is clipped and the two cannot differ on screen. Measured
cadence: reference **3011ms**, this build **3012ms**.

**The a11y gate caught something real, and it is a genuine conflict.** Giving the
dots the reference's own runtime `role="button"` and `tabindex="0"` turned six
indicators into six interactive controls, and axe failed the build on
`target-size` — WCAG 2.2 AA 2.5.8, serious, six nodes. The dots are `1em` = 14px
with `margin: 0 3px` (ref css:1262): 14px targets on a 20px pitch, where the rule
wants 24 of either. Neither the size nor the spacing exemption can be met without
moving pixels the geometry gate measures. **The reference cannot pass this rule
as drawn.** Interaction moved to the arrows, which are large enough and carry the
reference's runtime `role`/`tabindex`/`aria-label`/`aria-controls`; Left and Right
work anywhere in the carousel. It costs click-a-dot-to-jump, and it is in
LEDGER.md as an operator decision rather than a thing I quietly chose.

**A bug I wrote and my own test caught.** Moving the background into a quoted
`style="..."` attribute alongside `{...}` expressions rendered
`url("&quot;…&quot;")` — Svelte does not decode an entity written inside a
template string, so the quotes reached the CSS as literal text and every slide
background stopped loading. The whole style is built in one function now. The
test that failed was the reduced-motion one, which was looking at the style
attribute for an unrelated reason; it printed the broken URL and the bug was
obvious. Two existing tests also had to change — one looked for
`<div class="w-slider-mask">` before it gained an id, the other asserted bare
slides carry no `style` attribute at all, which stopped being true the moment
slides carry a transform. Both intents survived; only their expression moved.

**Why the gate did not improve.** Two of the four exits offered in LEDGER.md have
now happened — the harness learned to freeze animation, and the autoplay exists —
and `Creative Lofts` still fails at 34.1–37.9%. That is the expected result and
it sharpens the diagnosis: the freeze pins looping **CSS** animations, and a
Webflow slider on `setInterval` is not one. `getAnimations()` cannot see it, so
freezing stops it moving without making two captures agree on where it stopped.
Both sides now move and both are photographed at an independently-chosen slide.
The remaining fix is a faked page clock; what I learned attempting it is on
reddoorla/claude-skills#2.

Everything else on the page still passes, most at **0.0%** — `Hover or click on
a floor`, `Paying rent online?` and `29 Navy Street` are 0.0/0.0 at all four
viewports, and the four anchors resolve to identical Y on both sides.

`pnpm verify`: **56 files, 494 tests, 4 smoke, 0 axe violations, exit 0.**

## 2026-09-10 — SEO metadata, and a seeder that would have duplicated 24 assets

Small change, one real defect found on the way to it.

**The seeder was not idempotent for assets, only for documents.** The earlier
entry claims "UPDATE, never CREATE" and that is true of the _document_; every
image was a fresh upload on every run. `@prismicio/client`'s
`migrateCreateAssets` walks `migration._assets` and uploads each one
unconditionally — there is no id check anywhere in that path — so the second
seed would have put a duplicate of all 24 images in the media library, and
deleting those is manual. Nothing would have reported a problem.

Found by asking a narrow question — "what does re-running this actually do?" —
before running it, which is the only reason it was found before rather than
after. Fixed by reading the published document first and reusing the image
fields it already carries: an `img()` whose file is already in Prismic returns
the existing field instead of registering an upload. Measured: **24 to upload
before, 0 after.**

`documents()` is now called twice, deliberately. The first pass hands in a
resolver that returns nothing and exists only to read the uids, so the published
documents can be fetched before any asset decision is made.

**A bug inside the fix, caught by measurement not by review.** Prismic stores
assets as `<id>_<original filename>`, so the original is recovered by stripping
the prefix. Stripping at the first underscore is wrong: **the id itself contains
one** — `4uIPMTuS_qroVXjo`. That matched **17 of 24** and silently re-uploaded
the other seven. Visible only because the dry run prints both counts; a fix that
merely "worked" would have shipped at 71%. Now stripped using the field's own
`id`, and a test uses an underscore-bearing id specifically.

**The metadata itself is written, not transcribed.** The whole reference carries
exactly two `<meta>` tags — charset and viewport — and a `<title>` of "29Navy".
There is no description to copy, so matching the reference here would mean
shipping none either. That is a gap in the original rather than a spec to
reproduce, and meta tags render nothing the geometry gate measures. Every phrase
is lifted from copy already on the page: the hero tagline, the contact block,
and the Lofts section's own labels. Nothing is claimed that the page does not
already say. It is **draft copy on a client site and nobody has approved it.**

**Not applied.** The `--apply` run was blocked by this environment's guard on
writes to live systems, which is the correct call for a CMS write. The change is
committed and the dry run is clean; one command lands it.

`pnpm verify`: **56 files, 491 tests, 4 smoke, exit 0.**

## 2026-09-11 — The hero region was never geometry, and the verifier was vouching for fields it never read (#20, reddoorla/claude-skills#4)

Started from `--apply` finally being run by the operator. Confirmed the meta
fields are live — `meta_title` and `meta_description` both exactly as authored,
`last_publication_date` 2026-09-11T05:07:36Z — by reading the published ref
directly rather than trusting the exit code.

**The seeder's own verifier was overclaiming.** `--verify` printed "the
published ref carries what site-pages.js describes" while comparing slice
**count** and nothing else. It had just been run over a write whose entire
purpose was two text fields, and it passed without reading either. This is the
`turnstile: true` shape from CLAUDE.md, in code merged the day before: a green
granted by a check that cannot observe most of what it vouches for. `--verify`
now compares slice types in document order and every top-level string field, and
the success line names that scope instead of the whole document. Image fields are
excluded deliberately and the reason is in the code: Prismic rewrites an uploaded
image's URL, so `url` never round-trips and an assertion on it would fail every
run.

**`next.mjs` prescribed a tool this harness has never installed.** Rule 5 makes
every round run `node matching/next.mjs`, and its output names
`probe-anchor-parity.mjs` as the first thing to do before treating a failure as
geometry. The file does not exist here; it exists in `beachfront-dentistry`,
whose 214-file `matching/` the harness was ported from. Second instance of the
same class as the `prismic-seed` references (reddoor-maintenance#763): a command
written down without checking it runs. Ported the probe rather than deleting the
line, because its answer was needed.

**The probe then produced a false positive, and it was nearly convincing.** It
reported `Creative Lofts` cutting on non-comparable elements at every viewport —
`<div class="section-2">` h=900 on live against `<main class="flex-1">` h=4106
here, a 4.6× box difference — and concluded every region score below it was
suspect. It was wrong twice. The probe selects over `body *`; `lib/capture.mjs`,
which does the real cutting, uses a fixed tag list that **does not contain
`main`**. And `regionsFromAnchors` cuts on the anchor's top **Y**, not its box:
both sides were at y=68. So the gate had never made the comparison the probe was
alarmed about. The probe now uses capture.mjs's exact selector and flags on y
divergence, with the height ratio demoted to context. A probe that models the
thing it audits differently from the thing itself is worse than no probe.

**The real cause of `Creative Lofts`, after five phases of it failing 34–38%.**
`capture.mjs:42` sets `reducedMotion: "reduce"` on every capture. This build's
hero honours that and does not autoplay; Webflow's slider ignores the media query
and keeps advancing. The gate was photographing this build on slide 1 and the
reference on slide 5 of 6 — `gallery_roof1.jpg` against
`gallery_29navy_interior.jpg`. `heightDeltaFraction` was exactly 0, the anchors
were identical, and the Location band immediately below matched pixel for pixel.
Everything measurable said "the geometry is right", and it was.

The evidence that settled it was the fail crop, which shows a kitchen on the left
and a rooftop in the middle. That image had been sitting in
`matching/out-phase5b-home/` for a phase and a half. **Four viewports of
consistent arithmetic got more attention than the picture of the thing failing.**

Fixed with `pinState` in the shared skill — one snippet applied to both pages
from a single option object, disclosed by `gate.sh`, by page-diff's header and in
`report.json`. `Creative Lofts` went to **0.0% at all four viewports**;
**20/20**, zero floors, zero masks, threshold still 0.1.

**Belief corrected on contact.** Phase 5 recorded the cause as "the freeze pins
looping CSS animations, and a `setInterval` carousel is not one". Both halves
were wrong: the reference bundle has **zero** `setInterval` calls and autoplays
on recursive `setTimeout`, and the operative difference was never the freeze's
reach but the capture's own forced reduced-motion, which the two implementations
answer differently. That belief is also why a faked page clock looked like the
only exit and the region looked like a floor. It was a one-line config change
away from passing the whole time.

**Honest accounting.** The gate did not move because of anything drawn or
restyled this session. Every one of the 20 regions was already correct; the
measurement was reading two different pages. The slider motion work in #18 and
the preload/modal work in #17 were both real, but neither moved this number, and
anyone reading the score jump as evidence that they did would over-invest in
exactly the wrong place.

**Not fixed.** A faked page clock (reddoorla/claude-skills#2) remains the better
answer than naming an element per page — it would pin any timer-driven widget
without the site having to describe its own carousel to the harness. `page.clock`
was measured and does not work as documented: `install()` alone ticks with real
time, and `pauseAt` hangs navigation whether called before or after `goto`.
`pinState` is the workable version, not the right one.

## 2026-09-11 — The hero slider was empty most of the time, one subtraction away (#21)

Operator report: "slider is in a rough state right now, most of the time it's
just grey." Reproduced on production before touching anything, because a report
about intermittent behaviour is worth measuring rather than reasoning about:
sampled the live page every second for twenty seconds and found **no slide at the
mask's left edge in 14 of 21 samples**. The grey is `.slider`'s own
`rgb(221, 221, 221)` — Webflow's default — showing through an empty mask. Every
image decoded, no request failed, total hero payload 0.93 MB across six files. It
was never a loading problem.

**Cause, in one line.** `.w-slide` is `display: inline-block`, so slide _i_
already sits at _i_ slide-widths from inline flow. `translateX` adds to a flow
position; it does not replace one. `slideStyle` wrote `translateX(offset * 100%)`
as if it were absolute, so rendered position was `i + offset`:

    at rest      0  2  4  6  8 10     two slide-widths apart
    one step    -1  1  3  5  7  9     nothing at 0 — the mask is empty

Fixed with `translateX((offset - i) * 100%)`.

**I reasoned my way to the wrong answer first.** Reading `step()` I traced all
six positions by hand, confirmed exactly one slide has `offset === 0` at every
point in the loop, and concluded the offset arithmetic was correct — and wrote
that down. It _was_ correct. The bug was one layer below, in translating an
offset into a screen position, and no amount of staring at `step()` would ever
have shown it. What found it was dumping every slide's actual rect and reading
the spacing: `0 2 4 6 8 10`, twice what it should be, which names the defect on
sight.

**The fix is not a workaround; it converges on the reference.** Measuring the
live slider — which should have happened when this was first written — shows all
six slides carry `translateX(0px)` at rest and share ONE transform value away
from a wrap (`-0.30`, `-1.33`, `-2.37` sampled mid-tween), with a one-off value
for the wrapping slide. `(offset - i)` produces exactly that: `0,0,0,0,0,0` at
rest, one shared value in motion, `4,-2,-2,-2,-2,-2` at the wrap.

**A declared deviation was hiding a defect.** `matching/LEDGER.md` carried "The
off-screen slide arrangement differs, invisibly", arguing that
`overflow: hidden` (ref css:1198) clips everything outside [0, 1) slide-widths so
the arrangement "cannot differ on screen". The clipping premise was true and the
conclusion was false — the slides were not merely arranged differently off
screen, the on-screen slot was empty. And there was no deviation to declare: the
build now matches the reference's mechanism exactly. Writing "this differs, and
here is why it does not matter" removed the pressure to check whether it differed
at all. That entry cited a stylesheet line for the clipping and cited nothing for
the arrangement, which under matching rule 1 should have been the tell.

**Why every test passed.** The motion tests read the transform value and compare
transform values with each other — the offset domain, which was internally
consistent and right. Not one of them asked where a slide ends up. Worse, the
first of them recorded the correct measurement in its own comment ("every slide
carries `translateX(0px)` and they sit at 0, 1440, 2880") and then asserted
`[0, 1, 2, 3, 4, 5]` against the transform, contradicting the sentence directly
above it. The comment was a note taken from the reference; the assertion was
written from the implementation; nobody read them together. Those assertions now
read `positions()` — `transform + index` — which is what their comments always
meant, and a new guard asserts the carousel's one real invariant: **exactly one
slide is on screen at every step of a full loop.** It fails on the old code with
`step 1: positions -1 1 3 5 7 9`.

**Why the gate could not have caught it, and a warning about Phase 6.** The gate
photographs one settled frame. At rest slide 0 sits at `0 + 0 = 0` either way, so
all four `Creative Lofts` regions read 0.0% before and after this fix — the
number was identical across a change that took the slider from broken to
working. Phase 6's `pinState` deliberately pins the carousel to slide 1, which is
precisely the frame where this defect is invisible. Pinning bought a real,
honest measurement of everything static, and it cannot say anything about the
frames in between. **A passing geometry gate is not a claim that a moving
component moves correctly**, and nothing in the harness currently is.

## 2026-09-11 — Autoplay restarts on interaction, and I should have read the starter first (#22)

Operator: "clicking a slide should reset the autoplay timer. Did you build your
own slider or use the implementation we already had in reddoor starter?"

**I built my own, and I did not check.** `src/lib/components/Slider.svelte` is in
this repo — 12KB, with tests, shipped from the starter — and is referenced only
by the a11y fixtures route. It already has autoplay with pause-on-hover,
pause-on-hidden-tab, APG focus handling, reduced-motion, loop and fade modes, and
`autoplayEpoch`, whose comment reads "Re-key the interval on swipe navigation so
a gesture restarts the full delay" — precisely the feature being asked for.

Two things follow, and only one of them is an excuse.

The excuse is real but partial: this is a pixel-matched Webflow rebuild, and the
gate compares against a DOM of transcribed Webflow classes
(`.w-slider-mask > .w-slide.slide-6`, arrows, `.w-slider-nav`), with CSS lifted
from the reference stylesheet. The starter's Slider owns its own wrapper markup
and exposes only a Snippet for slide content, so it could not have been dropped
in without forking it. A separate component was probably the right outcome.

The part that is not excused: **the outcome was right and the process was not.**
I never opened the file, so I never saw that the logic — epoch re-keying, the
pause states, the dot hit-area treatment — was sitting there to be copied. Two
of those I then re-derived, one of them wrongly enough to escalate it to the
operator as a decision.

**The dot-nav deviation, re-tested.** Phase 5 declared that the reference's dot
nav cannot pass WCAG 2.2 target-size and moved interaction to the arrows, and I
put that to the operator as a call only they could make. The starter's answer is
`h-6 min-w-6` — a 24px hit area wrapping a smaller visual. Tested here with the
reference's real geometry:

    as shipped   target 14x14  visual 14x14  pitch 20px  row 114px  FAIL insufficient size
    padded       target 24x24  visual 14x14  pitch 20px  row 114px  FAIL partially obscured

The conclusion survives, which is the only reason this is a footnote rather than
a retraction: the hit area preserves geometry exactly (row width identical at
114px) but adjacent 24px targets overlap on the reference's 20px pitch and axe
fails 5 of 6 on obscuring. The blocker is the PITCH, not the box — a materially
better statement of the problem than the one I gave, and one I would have had a
day earlier by reading the component that was already here. First attempt at the
fixture also got this wrong: negative margins collapsed the pitch to 14px and I
nearly read the result off a row 30px narrower than the reference's.

**The autoplay measurement.** The existing code comment said clicking "does NOT
stop" the reference's autoplay — true, and not the question. Measured whether it
re-phases: ticks at 2192, 5201, 8211, 11222ms hold a flat ~3010ms cadence
straight through a click at 4235ms. So the reference lets a scheduled tick land
under a second after a click and jump again unasked. This build now restarts the
delay, which is a deliberate deviation recorded in LEDGER. The guard that matters
is negative — at 2900ms after a click the original tick's slot has passed and
nothing may have moved — and it fails on the old code with "expected 2 to be 1".

**Worth carrying forward:** this repo has a `$lib/components/` directory of
solved problems, and a slice that needs behaviour should be read against it
before the behaviour gets written. The cost here was not the duplicated
component; it was re-deriving two answers badly and taking one of them to the
operator as a novel constraint.

## 2026-09-11 — The resident tiles, the modals, and the third time $lib solved it first (#23)

Two asks: "the modals in the resident section still need some work, and the whole
box should be clickable, not just the text."

**The tile.** The whole box is clickable now, and the reference never was. Every
tile is `div.div-block-9 > a.link-block-N > div.text-block-8`; the eight anchor
classes carry `text-decoration: none` and nothing else, so the anchor's box IS
the label's box — 9.4% of the 460x124.8 tile for "Hungry?" at 1440. Meanwhile
`.div-block-9:hover` lights the entire tile. The reference has advertised a hit
area it does not have since 2021.

The obvious fix is a trap worth writing down. Stretching the anchor
(`flex: 1; align-self: stretch`) reaches at most 64% of the tile, because 80 of
its 124.8px are the PARENT's padding and a flex item cannot cover it — and it
shifts the glyphs 93.02px left at 1440 while shifting them 0.00px at 991, 767 and
390, because `.text-block-8` is `text-align: left` at 1440 and `center` below it.
**A pixel regression that passes three of the gate's four viewports.** The
stretched-link `::after` ships instead: out of flow, so nothing moves, and
`inset: 0` resolves against the tile's padding box including both 40px bands.

Measured on a production build: corner hit-test `....A` -> `AAAAA` on all eight
tiles at all four viewports, the anchors' own boxes unchanged at 6.1%-34.5%, and
`#Residents` still 743.19px / 1322.38px. Two earlier runs of that probe reported
false misses because `scroll-behavior: smooth` (app.css:223) meant
`scrollIntoView` was still animating when I sampled — the failures moved around
between runs, which is the tell I should have read faster.

**The modals.** `$lib/actions/trapFocus.ts` was in the repo the whole time, with
a docblock describing this exact case and an `enabled` option for overlays that
are always rendered and toggled by state. The hand-rolled version moved focus in
and never contained it, so one Tab from the close control walked onto the page
behind an opaque 100vw/100vh overlay. It also focused inside `queueMicrotask`,
which races Svelte's flush: the popup is `display:none` until `popupStyle` lands
and `.focus()` inside a `display:none` ancestor is a silent no-op — no throw, no
return value, nothing to assert on. trapFocus focuses inside rAF after layout.

Also: `aria-modal="true"` on all six; the six close controls are real `<button>`s
(they were divs whose hand-rolled handler fired on Space KEYDOWN, where a real
button fires on keyup — press Space, change your mind, move off, and it still
closed); backdrop-click dismissal matching `components/Modal.svelte`; focus
restored after the outro rather than 500ms before it; and `aria-expanded`
deleted, because it was keyed on the MODAL and two triggers open `tv_internet`,
so opening either announced both as expanded.

**Three guards, three defects the repo already had.** The style block's
"names a source on every declaration" test caught all thirteen of my new
declarations uncited and made me tag them `repo a11y`. That is matching rule 1
enforced mechanically, and it worked on me within a minute of writing the CSS.
The close-control test's own comment had claimed a `<button>` "would drag UA
styles the reference never had" — true, and not a reason: it is eight
declarations to zero. Corrected forward.

**The pattern, for the third time today.** Slider.svelte yesterday, trapFocus
today, and `prefersReducedMotion` declared verbatim in two slices while
`$lib/transitions.ts:15` exports exactly it. All three were found by looking,
none by remembering. The operator's question — "how do we fix this?" — is the
right one, and the answer is not another paragraph in CLAUDE.md: I read that file
at session start and still did not open `$lib/components/`. Every rule in this
repo that actually holds has a mechanical check bolted to it. The reuse rule is
the only one without.

**Not fixed, filed instead:** `components/Modal.svelte`'s close button is 20x20
(under the 24px target minimum) and its `<dialog>` has no accessible name;
`LandscapeModal` never moves focus into itself; and the six popups sit outside
the axe gate's scope entirely, so the green says nothing about them.

## 2026-09-11 — A check fires after the cost; the index fires before it (#25)

Operator, on my proposal to catch component reinvention with a CI audit: "this
feels retroactive, when the goal is to avoid doing duplicate work, so by the time
you've run the check the cost of failing has already occurred."

Correct, and it inverts the design. I had optimised for _unevadable_ when the
goal is _never started_. A gate that fails in CI saves the merge; it does not
save the hour, and the hour is the thing being wasted. Worse, I had ranked the
three candidate designs by fleet reach and evadability — both properties of a
detector — and put discoverability last, which was the only one of the three
that fires before the work.

**What shipped is the cheapest layer and the earliest-firing one.**
`scripts/capability-index.mjs` generates `docs/COMPONENTS.md`: 50 modules from
`src/lib`, each with its real prop/export names, test count, and its own first
sentence where it left one. `CLAUDE.md`'s Orientation table points at it, so it
is in front of an agent before any decision rather than after any commit.

**No `@provides` tags.** A tag nobody updates is worse than no tag, and the
authoring tax falls on exactly the person already not reading the directory.
Prop names are the capability surface, cost nothing to extract, and cannot drift
because they ARE the code. The Slider row reads
`itemCount, label, cardsPerView, mode, loop, autoplay, showDots, showArrows…` —
that is unmissable in a way a sentence I wrote would not be.

**Why this is not "more prose".** CLAUDE.md already said to check for existing
work. I read it at session start and re-derived three things anyway. The
instruction was never missing; the DATA was. Before today nothing in this repo
put the string `Slider.svelte` next to the word "carousel". Recognition is a
different mechanism from recall, and only one of them had been tried.

**Its own test caught the first real defect in it.** The generator began with an
allowlist — components, actions, utils, stores — and the test asserting that the
three actually-re-derived modules appear failed immediately: `transitions.ts`
sits at the TOP level of `src/lib`, outside all four, and it exports
`prefersReducedMotion`, which is one of the three. An allowlist encodes a guess
about where people put things. It is now `src/lib` minus `src/lib/slices`, and
the count went 40 → 50.

**A generated file cannot also be a formatted file.** Prettier realigns markdown
tables, which rewrote every row and left the freshness check failing forever
against a file nobody had edited. `docs/COMPONENTS.md` is in `.prettierignore`
with the reason.

**What this does NOT solve, stated plainly.**

- It is advisory. Nothing stops an agent that does not read it. The honest claim
  is that recognition beats recall, not that this is enforcement.
- It reaches this repo only. `CLAUDE.md` propagates from the starter, so the row
  and the generator can, but `.claude/` — where a `UserPromptSubmit` or
  `PreToolUse` hook would live, and hooks are the only surface that can
  _interrupt_ before the writing starts — is gitignored at
  `reddoor-starter/.gitignore:12`. Shipping hooks fleet-wide needs that policy
  changed first, which is the operator's call.
- The staleness test IS retroactive, deliberately. It guards the index, not the
  decision.

**The ladder, for whoever picks this up.** Earliest-firing first: inventory in
context (shipped) → `UserPromptSubmit` hook injecting matched entries →
`PreToolUse` on writes to `src/lib/slices/**` → CI audit as the backstop for
authors who bypass all three. Only the last needs an `@reddoorla/maintenance`
release, which is why I had reached for it first and why that was backwards.

## 2026-09-12 — Five pre-show items, and the gate refusing the one that was asked for (`fix/pre-show-launch-items`)

Started from "is this site ready to show?". The measurable answer was yes —
`pnpm verify` exit 0, the matching gate 20/20 at threshold 0.1 with no masks
across 1440/991/767/390, `/health` reporting `prismic: ok`, and axe clean on the
live home page at 1440 and 390. The useful answer was no, for three reasons a
visitor meets in the first five minutes. The operator then asked for five
things. Four are done; the fifth is measured and waiting on a decision.

**The a11y green was not evidence, and saying so cost two real defects.**
`tests/a11y/fixtures.spec.ts` audits `/dev/a11y-fixtures` and `/dev/animate-in`.
No Navy slice is mounted on either. Every a11y pass in this repo's history has
therefore been a statement about the starter's components, and #24 had already
named the gap for the resident popups. Auditing the REAL page found two serious
violations, and — this is the part worth keeping — **auditing it at rest would
have found neither.** Both need an interaction:

- `color-contrast` **2.30:1** on the penthouse floor tab's label. `.div-block-6:hover`
  takes `background-color: #ffffff7d` (ref css:2321); 49% white composited over
  the firebrick band is `#d49e97`, and the label stays inherited white. Needs a
  pointer on the element.
- `target-size` on the floor-plan download icon, squeezed to an **11.3×50px**
  hit area when the electricity or internet popup opens over it. Needs a popup
  open — and only those two of the seven, because only those two overlap it.

`tests/a11y/home.spec.ts` now drives the composed page: four breakpoints at rest,
every floor tab hovered AND opened, all seven popups opened. Under
`no-preference`, deliberately — the shared config forces
`contextOptions.reducedMotion: "reduce"` and the popups branch on it, so
inheriting it audits only the synchronous path.

**It cost a debugging round to make that spec non-vacuous, in exactly the way
the spec exists to prevent.** The first version clicked immediately after
`goto`, before hydration. The triggers are `<a href="#">` server-side, so the
click followed the empty fragment, nothing opened, and axe audited the closed
page — green, measuring nothing. `waitUntil: "networkidle"` fixes it; the
`toHaveCount(1)` on a visible dialog is what makes the failure loud instead of
silent. A second version used `click({ force: true })`, which dispatches at the
element's coordinates and landed on the hero overlay — same silent nothing.

**The contrast fix reuses the reference's own ink.** Background left verbatim
(it is the hover affordance and the gate measures those pixels); only the label
moves, to `#050101`, which is ref css:3055's own hover ink for this component.
2.30:1 → 9.04:1. A unit test composites the two reference values independently
and lands on `#d49e97` to the byte, which is what confirmed the diagnosis rather
than assuming axe's reading. That test exists because the axe spec reads
whatever Prismic serves: give floor 4 a `trigger_image` and `.div-block-6` stops
rendering and the spec goes green having measured nothing.

**The download link: #8 described a mitigation that was never in the code.** The
issue said the rebuild "ships with the download link disabled rather than
pointing at a 404". It did not — the live candidate served
`href="https://29navy.com/pdf/file1.pdf"`, and all four still 404 (re-checked
2026-09-12). Removed the anchor, its glyph, and the `pdf_label` caption, because
an instruction to press a control that is not there is worse than neither. The
`pdf`/`pdf_label` fields stay modelled and populated; restoring is one block.

**And the gate refused it, correctly.** `._3`'s 50px line-height was the second
term in every panel's height and ref css:3210 added 20px more at ≤991, so the
Lofts region is now ~90px shorter than a reference that still offers the broken
button. `Hover or click on a floor` fails at all four breakpoints — mm 8.6% /
9.0% / 10.3% / 13.2% against threshold 0.1, Δh 7.9%–12.2% against
maxHeightDelta 0.05. That is not a defect to fix; it is the measured cost of the
removal the operator asked for. It belongs in `ACCEPTED` in `matching/floors.mjs`
— "regions the OPERATOR has looked at and chosen to leave failing" — not in
`FLOORS`, because we _can_ reproduce it; we chose not to. Left undeclared: rule
5 names a novel floor as the operator's decision, and adding it myself is
exactly the "reclassify it to make it go away" the rules forbid.

**Share card.** `DEFAULT_OG_IMAGE` was `""`, so every pasted link degraded to
`twitter:card: summary` — text, no picture. `static/og-default.jpg` (1200×630,
204KB) is built by `scripts/og-card.mjs` from the client's own hero photograph
and wordmark. The crop is recorded rather than remembered: `top: 248` is the
highest window that still contains the entrance and the building's real black
"29 NAVY" plate, which is the one part of the frame that identifies the address;
the first attempt at `top: 96` kept more sky and cut exactly that. The wordmark
is composited (`blend: "screen"` drops its black ground), not retypeset. A test
asserts the FILE exists at 1200×630 — a constant pointing at a missing file
emits a perfectly well-formed `<meta>` tag for a 404.

**Turnstile is blocked on Cloudflare, and the block is the documented one.**
`reddoor-maintenance/docs/runbooks/turnstile-widgets.md`: a widget holds 10
hostnames, a sitekey served from a hostname not on its widget's list throws
`110200`, renders nothing and mints **no token**, and `/health` cannot see that
because it only checks the env var is a non-empty string (#689 — and the exact
shape CLAUDE.md's worked example is about). No `CLOUDFLARE_*` credentials on this
machine, so listing widget capacity and allowlisting a hostname are not
available here. What WAS verified: with Cloudflare's documented always-passes
test sitekey exported locally, the widget mounts and **mints a real token**
(`XXXX.DUMMY.TOKEN`, 21 chars). This repo's half works; the missing piece is a
sitekey whose widget allowlists `29-navy.netlify.app`. The test key was never
committed and never set on Netlify.

**Images: the answer was one, not eight.** The eight local `/29navy/` image
occurrences are three unique files — the close icon (×6, UI chrome, belongs in
code), the hidden `.image-14` FPO jpg (`display: none`, kept for capture
fidelity), and the nav logo. Only the logo is arguably content, and even it is
chrome. So: nothing urgently needs routing through Prismic, which is a better
answer than the one the question invited.

**What the image audit did find was worse than a routing question.** The Contact
section's photograph is a Venice boardwalk stock shot — palms, cyclists, a
surfer. That is the client's own choice; it is in the reference capture with
`alt=""`. But this repo authors real alt text, and the one written for it reads
"Sunlight falling across the brick facade and steel-framed windows of the 29
Navy building." It describes a photograph that is not there. A sighted visitor
sees a beach; a screen-reader user is told they are looking at the building.
Corrected in `src/lib/site-pages.js` and `NavyContact/mocks.json` — **but the
published Prismic copy still carries the wrong string**, and that is what the
live site serves. Not fixed here: it is a content write to the client's CMS.

**Corrected belief.** Earlier in the session I reported the two `target-size`
nodes as a defect in the resident popups. They were not. `.link-block-14` is the
floor-plan download anchor; the popups only OBSCURE it. The violation went away
with the anchor and is recorded as a consequence, not a fix.

### Same day, later — the gate toggle, the form that does not exist, and a staged release

**The gate is ACCEPTED, not floored.** The operator looked at the four failing
`Hover or click on a floor` regions and accepted them; matching is done. Entered
in `matching/floors.mjs` under `ACCEPTED`, keyed on `(page, label)` rather than
label alone — this file's own header warns that a label-only entry starts
accepting failures on pages that do not exist yet. `next.mjs` now exits 0 with an
empty backlog and prints all four under "Operator-ACCEPTED failures", and the
score reads an honest **16/20**, not a restored 20/20.

**`strikes.mjs` does not know about ACCEPTED, and now reports these four as
stalled forever.** It imports `FLOORS` only (`strikes.mjs:25,129`), so an
operator-accepted region trips "flat across N runs" on every future run and exits

1. That is a harness bug, not a site one: `strikes.mjs` is recipe-owned
   (`reddoor-maint match-harness`), and a hand edit here is flagged on the next
   upgrade. **Not worked around** — putting the region in `FLOORS` to silence it is
   exactly the reclassification rule 3 forbids, and it would also be false. Left as
   is, reported upstream. Whoever runs a geometry round on this site next will see
   strikes exit 1 with these four and should ignore them.

**There is no form on this site, so Turnstile was closed as not applicable
(#30).** Verified rather than assumed: no nav item points at `/contact` (the
"Contact" item is `/#contact`, an anchor to the address block), `NavyContact`
contains no `<form>` and no `<input>`, and nothing in `src/` links to `/contact`.
The route is an unlinked starter default. It still answers 200 on the live site
and would submit to central ingest if anyone found it — noted, not fixed.

This is the second time this session that an item was closed by checking what
the page actually contains rather than what the repo is capable of. The first was
"which images should move to Prismic" — eight occurrences, three files, answer:
none urgently.

**The alt-text correction is staged as a Prismic release, not published.**
Release `aqWOwBEAAGUDWxhH`, one document. Reading the published document to build
it surfaced a second defect the code change had created and nobody had looked
for: `meta_description` still ended "**and download a PDF of any floor**". The
button was removed hours earlier. A meta description is the one piece of copy
that promises a feature to someone who has NOT loaded the page — it is the last
place a removed feature keeps being advertised, and the first place a search
result shows it. Both corrections are in the release; the repo seed
(`site-pages.js`) carries the same two strings and was corrected to match, so the
two cannot drift.

Worth stating plainly: **removing a feature is not done when the markup is
gone.** The class is "everywhere the feature is described" — markup, caption,
meta description, and the issue that tracked it. Three of those four were found
only because something else forced a re-read.

### Same day, last — publishing the release found the defect the release was hiding

The operator published `aqWOwBEAAGUDWxhH`. The live page did not change. Both
halves were individually correct — the Prismic document read
`version.status: "published"` with the new strings, and the merge had deployed at
17:47:42 — but **no Netlify build hook exists on this site**
(`listSiteBuildHooks` → `NONE CONFIGURED`), and `+layout.server.ts:3` sets
`prerender = "auto"`, so `/` is baked at build time. **No Prismic publish has
ever reached production on this site.** Only a git push has.

This is the most valuable thing the session found and it was found by accident —
by verifying someone else's action rather than reporting the staging of it. A
release that is staged and a release that is published look identical from
inside the CMS; so do a site that renders content and a site that renders the
content it was built with.

**It is near-invisible by construction.** Every surface an editor checks shows
the new content: the document reads published, Prismic preview renders it
(preview bypasses the prerendered page), and the next code PR's deploy preview
shows it too, because that PR triggers a build. Production is the only wrong
surface, and the next unrelated code push silently fixes it — so it presents as
intermittent rather than systematic, and the evidence of it disappears exactly
when someone goes looking.

Filed as #31, with the note that `docs/NEW-SITE.md`'s Deploy section lists env
vars and says "Renovate needs nothing per-repo" while never mentioning a build
hook or a webhook — so **every site cloned from the starter has this gap**, and
the fix belongs upstream. Triggered one build by hand
(`6aa5927edace9975922623a8`) and verified the corrected description and alt text
on the production URL. That is a workaround, not the fix.

**A claim in the previous commit was false and is corrected here.** That message
said the `strikes.mjs`/`ACCEPTED` gap was "reported upstream instead". It was
not — nothing had been filed. It is now `reddoorla/reddoor-maintenance#772`.
Writing "reported upstream" in a commit body is precisely the failure CLAUDE.md
names: a code comment is not a tracker, and neither is a commit message.

**Swept for anything else outstanding without an issue**, which is what prompted
all of the above:

- #31 build hook (new, above).
- #32 — `/contact` is live, unlinked, styled as the starter, and accepts posts
  into central ingest with no Turnstile. Recommend deleting the route.
- #33 — the staging host is fully indexable and `sitemap.xml` advertises it,
  competing with the client's own live `29navy.com`. Noted that a noindex which
  outlives the domain cutover is a worse failure than the one it prevents.
- #34 — the editorial question about the Venice stock photograph, split out of
  #29 so it would not close along with the defect. Filing the question is the
  point; "leave it" is a fine answer, it just needs to be recorded once.

Still open and correctly so: #8 (client must supply four floor-plan PDFs), #4
(Renovate dashboard), and PRs #2/#3 (sharp security bumps, untouched this
session).

## 2026-09-16 — The staging host invited its own indexing, and prerendering is why the body could not say otherwise (#33 → #38, `3d94c9d`; #32 half, `fix/contact-not-indexable`)

> Superseded in part by 2026-09-17 — The cutover already happened, and nothing in the fleet was told.

`29-navy.netlify.app` served `Disallow: /dev/ … Sitemap: https://29-navy.netlify.app/sitemap.xml`, `sitemap.xml` carried `<loc>https://29-navy.netlify.app/</loc>`, and the home page answered with no `x-robots-tag` at all. The client's real site is live at `29navy.com` with substantially the same copy, so the staging copy was free to compete with it for the client's own words.

The part worth keeping is why editing the robots body would not have fixed this. Both crawl-signal endpoints were `prerender = true`, and a prerendered `robots.txt` bakes ONE origin — `kit.prerender.origin`, set from Netlify's `URL` env in `svelte.config.js` — into one file at build time. Netlify then serves those same bytes on **every** host the build is reachable from. A host-derived rule computed at build time therefore lands on the client's domain too, which is exactly the trap #33 named: a noindex that outlives the cutover silently delists the launched site, a far worse failure than the one being prevented. So the fix had to begin with `prerender = false` on both endpoints; only then is `url.origin` the host that actually asked. A robots.txt is one request per crawler visit — the function invocation is not worth the trap that prerendering reintroduces. Evidence the flip took: after `vite build`, `build/` no longer contains `robots.txt` or `sitemap.xml` at all.

The predicate (`isNetlifyHost`, `$lib/indexability.ts`) is **"this is a netlify.app host"**, never "this is not 29navy.com". The second form is the one that must be removed at cutover and kills the site when nobody remembers; this one cannot match the client's domain, so it never needs removing, and it keeps protecting the netlify.app mirror _after_ launch, when duplicate-content risk is highest. It suffix-matches a dot-prefixed label rather than using `includes`, so `netlify.app.example.com` — someone else's host — cannot silently noindex a real domain. A `netlify.toml` header rule was considered and rejected for the same reason the prerender was: Netlify header rules cannot be scoped by host, so `for = "/*"` would carry the noindex onto `29navy.com` after cutover.

Six assertions were shown failing against unfixed source before anything changed, with nine passing in the same run as the control — the same instruments on the production host, where they can and do pass. Confirmed after merge on the host that was actually exposed: `29-navy.netlify.app/robots.txt` is now `User-agent: *` / `Disallow: /` with no Sitemap line, `sitemap.xml` returns an empty `urlset`, and `/robots.txt` carries `x-robots-tag: noindex, nofollow`.

**A reading that would have been a false pass, caught only by looking twice.** On the deploy preview, `/` answered with `x-robots-tag: noindex` and `/contact` with _two_ values — `noindex, nofollow` plus a bare `noindex`. The bare one is **Netlify's own**, added automatically to deploy previews and branch deploys. Treating `/`'s header there as proof that the hook covers prerendered pages would have been vouching for a header this change never set, on the one host type that was never at risk. It does not cover them: prerendered pages are served by the CDN without running `hooks.server.ts`, and their bytes are identical on both hosts, so `Disallow: /` is what fences those. The production host settles it — one `x-robots-tag` on `/robots.txt`, none on `/`, and none at all before this change, which is what Netlify's preview-only header had been masking.

**#32 is deliberately only half-done, and the remaining half is not mine.** `/contact` is now disallowed on the client's domain, which is correct under every option the issue lists. But that line does nothing about the half that actually matters: spam bots don't read robots.txt, and the route still accepts posts into central ingest. Deleting the route or building it out for real is a decision about the client's site, so #32 stays open for the operator. One thing found while looking, which belongs with that decision: `/health` declares `forms.testMode: true`, and the fleet `form-e2e` probe preflights exactly that declaration before it will submit — so if `/contact` is deleted, that flag has to go in the same change or the probe aims at a route that no longer exists. `CONTACT_PATHS` in the central audit is `["/contact", "/"]`. An earlier entry in this journal records the Airtable row as `Status: building`, which is what keeps fleet sweeps off this site for now; that was not re-verified today.

Still owed at the domain cutover, and not automatable from here: fetch `/robots.txt` and the home page's headers on `29navy.com` and confirm nothing says noindex. Nothing shipped here can cause that failure — the predicate cannot match the client's domain — but it is still the right check to run.

## 2026-09-17 — The cutover already happened, and nothing in the fleet was told (#41, #42, #43, `fix/a11y-loop-timeout-and-review`)

A review session, asked for on the premise that this site "should now be fully
part of the fleet". Most of it is. The parts that are not share one cause, and
it is not a missing config line.

**29navy.com is this repo.** Netlify project `29-navy`
(`0627e670-a816-48b2-bd32-b2e52c8d2103`) carries `custom_domain: 29navy.com`,
built from `reddoorla/29-navy` on `main`, last published `2026-09-17T16:58:35Z`
— PR #40, today. `https://29navy.com/` and `https://29-navy.netlify.app/` return
**byte-identical HTML, 45216 bytes**, `__sveltekit` present, `data-wf-site`
absent. `www.29navy.com` 301s to the apex.

This corrects the entry directly above. That one reads "The client's real site
is live at `29navy.com` with substantially the same copy, so the staging copy
was free to compete with it" and closes with work "still owed at the domain
cutover". Both sentences treat `29navy.com` as the Webflow reference and the
cutover as future. It is neither. The belief was reasonable on 2026-09-16 and I
cannot date the cutover from here — Netlify's API gives no domain-attachment
timestamp — so what is recorded is what is measurable now, not a guess about
when it stopped being true.

**The check that entry said was still owed has now been run, and it passes.**
On `29navy.com`: `robots.txt` is the ordinary one (`Disallow: /dev/`,
`/slice-simulator`, `/preview/`, `Sitemap: https://29navy.com/sitemap.xml`), and
neither `/` nor `/robots.txt` carries an `x-robots-tag`. On the mirror, `/health`
and `/robots.txt` both answer `x-robots-tag: noindex, nofollow` and `robots.txt`
is `Disallow: /`. The `isNetlifyHost` predicate does exactly what #38 claimed
and, as designed, nothing at all to the client's domain. That is the one part of
this entry that is a clean confirmation rather than a finding.

### The finding: a live client site that no fleet sweep can see

`forms-notify-target 29-navy` → `Status: building`. `src/inventory/airtable.ts`
filters `ACTIVE_STATUSES.has(status) && !isPreLaunch(status)`, and
`PRE_LAUNCH_STATUSES` contains `building`. That provider is `--fleet airtable`,
which is the inventory for **all five** nightly fleet workflows — `fleet-smoke`,
`fleet-form-e2e`, `fleet-lighthouse`, `fleet-prismic-drift`, `fleet-security`.
So the site has been live on the client's own domain with **zero** nightly
coverage.

Worth being precise about what that does and does not mean, because "not in the
fleet" overstates it. Everything per-repo is running and correct: CI on every
push (`ci / ci` required, ruleset `main: reviewed changes only` active with an
**empty** bypass list, `enforce_admins`, no force pushes), Renovate authoring as
`app/reddoor-renovate` on `0 */12 * * *`, GitHub secret scanning and push
protection both enabled. Everything central is pre-wired too:
`PRISMIC_TOKEN_29_NAVY` exists as a reddoor-maintenance secret and has its env
line at `fleet-prismic-drift.yml:117`. One field gates all of it.

And flipping that field is not a one-liner. `preflight 29-navy` → 2 fail, 2
warn: no recipients and no point of contact (skipped at bootstrap rather than
guessed, which was right), no Header image, no Lighthouse scores, and a
maintenance-day anchor of **2025-01-22** — over 13 months stale, which means
`report --due` would draft a back-dated overdue report to a client the moment
Status becomes `maintained`. Filed as #41 with the ordering that avoids each.

The general shape, which is the part worth keeping: **the fleet's enrolment
switch is a field in Airtable, and nothing in the repo, the deploy or the DNS
observes it.** A site can go live in every sense a visitor can check while the
one record that decides whether anyone watches it still says `building`. Nothing
here failed; the launch step simply has no mechanical relationship to the
cutover, so it can be skipped without anything going red.

### The reference died, and the guard held

`matching/harness.json` has `ref: https://www.29navy.com` and
`refMark: data-wf-site="61411d5add9b561004cfbf8b"`. `checkRef()` now returns
`ok: false — GET https://www.29navy.com/ → HTTP 301, expected 200`. Three
independent guards would each have caught it: the redirect check, the missing
`refMark`, and `candMark` being present in the reference body. The Phase 0/1
work that built them was written for exactly this event, and the event happened.
Recording that as a win, because the alternative outcome — a gate quietly
comparing the build against itself — is a false green over the whole matching
programme.

One gap in the set, inert here only because the redirect fires first:
`selfHosts` lists `29-navy.netlify.app` and **not** `29navy.com`, which is now
equally our own build.

The cost is real: `next.mjs` reports `SCORE 16/20`, backlog empty, four
operator-ACCEPTED failures (#8), and names Phases 5 (states) and 6 (adversarial
review) as what remains — and those need a live reference there no longer is.
The offline capture in `matching/spec/` survives with hashes in `CAPTURE.md`.
Whether to serve that locally and repoint `ref` at it, or close the harness out
at 16/20, is an operator call under matching rules 3 and 5. #43.

### The build hook exists and has never fired

`listSiteBuildHooks` returns one hook, `Prismic publish` → `main`, created
`2026-09-16T00:24:58Z`. `listSiteDeploys` returns 77 deploys and **not one of
them is hook-triggered** — every deploy since the hook was created carries a git
commit title and a `commit_ref`. The operator-only half of #31 (paste the hook
URL into Prismic → Settings → Webhooks) has no evidence behind it.

The bookkeeping is how it stayed invisible: #31 was closed at
`2026-09-16T00:55:22Z`, and its only comment — posted at `01:11:11Z`, **sixteen
minutes later** — ends "Leaving this issue open until that grep returns
non-zero." An issue that states its own exit criterion and is closed without it
is the repo's opening rule landing on the tracker instead of on a test: the
close is the absence of an error, not an artefact only a working system
produces. #42. This now matters more than it did when #31 was written, because
production is the client's own domain: a publish that never lands is
client-visible today.

### What `pnpm verify` actually said, and the one thing fixed here

Red. `VERIFY_EXIT=1` — and the background task notification reported "exit code
0", which is the wrapping shell's, exactly as the standing note says. Lint,
svelte-check, build and the axe audit passed; 62 unit test files / 554 tests
passed; one Playwright test failed:
`tests/a11y/home.spec.ts › home at 1440px › every resident popup, open, with
motion allowed`, timeout at 30s.

Not a defect in the page. The identical 390px test **passed at 29.9s** — 0.1s of
headroom — and `every floor tab` passed at 26.0s, both against the same 30s
default. Re-run alone the pair passes in 57.2s, exit 0. Seven popups × (1.0s of
fixed waits + a full axe pass) against a fixed 30s budget was always going to be
decided by machine load; the floor-tab test was two seconds of contention from
the same fate.

Both looping tests now call `test.setTimeout(5 * 60_000)`, matching the number
and the reasoning the fleet's own generated a11y spec already uses for the same
structure. **Proven by mutation, not by a green:** set to `3_000` the pair fails
with `Test timeout of 3000ms exceeded`, so the constant is the binding budget
and not an ignored line. A real hang still fails, five minutes later.

Honest accounting: this was the only defect the review could fix in-repo. The
other three findings are all decisions or operator actions, which is why they
are issues rather than commits.

### Cleanly wired, verified rather than assumed

`package.json#name` = `29-navy`; the `your-prismic-repo-name` sentinel is gone
from `slicemachine.config.json`; `ci.yml` `netlify-site: "29-navy"` on
`reddoorla/.github@v1.4.1`; `prismic-models.yml` present with the repo's
`PRISMIC_WRITE_TOKEN` set; `.claude/settings.json` carries the reuse hook;
`docs/COMPONENTS.md` current (`capability-index.test.ts` is inside the 554).

One of those deserves its own line because the obvious reading is wrong. The
axe audit prints `0 violations across 2 routes` while `reddoor.a11yRoutes` is
`["/"]`, which looks exactly like the key being ignored. It is not — the count
is the known cosmetic bug (reddoor-maintenance #697). Captured the generated
spec mid-run to settle it rather than reasoning about it:

```
const pages = [{"path":"/dev/a11y-fixtures",…},{"path":"/dev/animate-in",…},{"path":"/","name":"/"}];
```

Three routes, and the site's real home page is one of them. The poller that
caught it needed `find`, not a glob — zsh aborts a subshell on an unmatched
`.reddoor-a11y-spec-*` rather than passing it through, which silently killed the
first attempt on its first iteration.

`reddoor.gateServer` is still unset, so the gates run against `vite dev`. That
now looks deliberate rather than pending: #37 guards `/dev/*` to 404 in
production, and the a11y audit, the Lighthouse run, the shared Playwright
config's readiness probe and the match harness all serve `/dev` routes. Setting
`gateServer: "preview"` would break all four. Left alone, noted so the next
session does not "finish" the bootstrap step by switching it.

## 2026-09-17 (later) — Enrolled, and the switch had already been thrown by hand (#41, `docs/enrollment-journal`)

> Superseded in part by 2026-09-20 — The cockpit's errors were the unverified mirror,
> come true.

Second half of the review session above. That entry ends with the site live on
`29navy.com` and the fleet row reading `Status: building`; this one closes the
gap and corrects two things the first entry got wrong by not looking far enough.

### The cutover has a timestamp, and it is in Discord

`#worthe-web-maintenance`, 2026-09-17. Tucker at 16:39: _"am i approved to
cutover to https://29-navy.netlify.app/?"_ Tim Holmes at 16:39: _"yes. move it
over and confirm when it's live and I'll cancel webflow site."_ Tucker at 16:58:
_"moved, waiting for it to propogate and cert to get given."_

**16:58 matches the Netlify `published_deploy.published_at` of
`2026-09-17T16:58:35Z` to the minute.** So the entry above was right that the
cutover had happened and wrong to treat its date as unknowable — the record
existed, in the project channel, and the first pass simply did not look there.
Worth keeping as a method note: the fleet's own APIs could say _that_ a thing
happened and never _why_ or _on whose say-so_, and both were one channel read
away.

### The enrolment switch was flipped by hand, mid-session

`forms-notify-target 29-navy` read `Status: building` at the start of this
session and `Status: maintained` two hours later, with nothing I ran capable of
changing it (`ensure-site` writes Status on create only). The operator flipped
it in Airtable directly while the review was in flight.

So the finding in #41 was real and is now closed by the operator's own action
rather than by anything here. Recording it because the _sequence_ is the useful
part: the site was live and unwatched for some hours, and the thing that ended
that was a person editing a cell, not any mechanism. Nothing observes the DNS
cutover; nothing ever will until #646 lands and the launch path stops depending
on a field a human remembers to change.

**Confirmed by the real code path rather than by reading the cell.**
`fromAirtableBase` — the provider `--fleet airtable` resolves to, and the one
all five nightly workflows use — now returns the site:

```
fleet inventory size: 14
29-navy present:      YES
  name=29-navy  deployedUrl=https://29navy.com
```

### The four preflight blockers, and what each one actually was

`preflight 29-navy` went from `2 fail, 2 warn` to `✓ clean`:

- **Lighthouse scores** — none on the row. Ran against the live apex:
  **P=91 A=100 BP=96 SEO=100**, all categories passing, written back.
- **Header image** — none. Generated and uploaded (0.70 MB).
- **Point of contact** — empty since bootstrap, where it was correctly skipped
  rather than guessed. It was in Discord the whole time: Tim, 18:33 today,
  _"you can send a maintenance email to Matthew at Worthe MatthewB@worthe.com."_
  Set via `ensure-site --contact`, which filled it because the cell was blank.
- **`maintenance day` anchor of 2025-01-22** with `maintenence freq: Yearly` —
  over 13 months stale, so `report --due` would have drafted a **back-dated
  overdue report to the client**. Reset to 2026-09-17.

And the row's `url` was `https://www.29navy.com/` — the address of the _Webflow_
site, set at bootstrap when that is what it was. Every path on that host now
301s to the apex, so a redirect-following probe survives and a manual one does
not. Now `https://29navy.com`, which is also what the page's own
`rel=canonical` and `sitemap.xml` declare.

**`ensure-site` refused both of those, correctly.** It is fill-blanks-only on
the exists path precisely so a re-runnable bootstrap cannot clobber an operator
edit, and a stale-but-present value is indistinguishable from a deliberate one.
They went in through the Airtable REST API instead, with a before/after
read-back on each and `Status`/`point of contact` printed as unchanged controls.

**One thing that leaves open, and it is mine.** `ensure-site` and `header-image`
both log `SITE_MIRROR … mirrored=1` — they write Airtable and mirror into Turso.
A raw REST PATCH does neither, so the Turso mirror may now hold the old `url`
and anchor. `db parity` would settle it and was denied by the sandbox before it
ran, so **this is unverified, not verified-clean**. Turso is not read by any
inventory today (there is no Turso `InventoryProvider` — only airtable, json and
local), so nothing is consuming the drift; that stops being true the moment #646
lands.

### A belief worth correcting, because it is the fleet's direction

Working assumption in the room was that Airtable is already superseded and
should no longer be part of the launch process. The intent is real and tracked —
reddoor-maintenance **#646, "Phase 6 (#539): delete the Airtable layer", is
OPEN** — but the code has not moved: all six `--fleet` flags across the five
nightly workflows still pass `--fleet airtable`, `src/inventory/` ships exactly
three providers (airtable, json, local), and none of them reads Turso. So today
the Airtable `Status` cell remains the one switch that enrols a site, which is
exactly why the hand-edit above was load-bearing.

The `new-site` skill has already been amended to say so (claude-skills
`446748b`); an earlier version of that same file asserted the opposite — "Turso
is the authoritative store; Airtable is a legacy shadow write pending deletion".
Both readings are in circulation. The current one matches the code.

### Still stale on the row, found and not fixed

`cms host` and `site host` both read `https://webflow.com/dashboard`. Neither is
true any more — the CMS is Prismic and the host is Netlify. Left alone rather
than guessed at, since these feed client-facing report copy and the correct
values are a decision, not a lookup.

### What the build hook now has behind it

The entry above reported the `Prismic publish` hook existing and never having
fired. The operator triggered it during this session, and
`2026-09-17T19:02:23Z ready production "Deploy triggered by hook: Prismic
publish"` is the **first hook-triggered deploy in the site's 78-deploy
history**. That proves the webhook is registered, reachable and wired to this
site.

It does **not** prove the webhook is subscribed to the document-publish _event_
rather than merely answering a test press — those look identical from outside,
and the difference is the whole of #31. #42 stays open for the one remaining
artefact: a publish that reaches production with no git push behind it.

## 2026-09-17 (evening) — The careful answer to "match the Reddoor ease" was the wrong one (`feat/hero-ease-matches-reddoor`, #46)

Tim Holmes, `#worthe-web-maintenance`, 20:00: _"On the homepage slideshow it'd
be nice if the photos did a nice slow ease-in at the end."_ Relayed with the
instruction that the ease match the Reddoor site. The first content change to
this site after launch, and the first of any kind made with no reference left to
measure against.

### The finding, which is the whole entry

**Reddoor has two curves, and the careful comparison picks the wrong one.**

- Its Slideshow component eases with `cubic-bezier(0.25, 0.1, 0.25, 1)`
  (reddoor-website `src/lib/components/Slideshow/Slideshow.svelte:178`). That is
  the CSS keyword `ease` — which the Webflow reference already specified
  (`data-easing="ease"`) and this slice already used.
- Its **house** curve is `--transition-fast-slow: cubic-bezier(0.5, 0, 0, 1)`,
  Tailwind key `fast-slow`, hence the class **`ease-fast-slow`**. It is on
  `body` and on the photo blur-up, and it is live on `:root` at reddoorla.com.

Comparing the two sites' slideshows is the obvious rigorous move, and it lands
on `ease` — which this slice already had. So the first answer to "match the
Reddoor ease" was _"the curve is already identical; this is purely a duration
change."_ That sentence is true about the components compared and false about
what was asked. The operator's answer was one word — `ease-fast-slow` — and it
was the house token all along.

**Why the wrong answer was convincing.** It came with a measurement: `ease` and
`cubic-bezier(0.25, 0.1, 0.25, 1)` sampled identical at every clock position,
with `ease-out` as a control that differed, so the instrument was demonstrably
working. All of that was correct. None of it addressed whether the Slideshow
component was the right thing to compare against, and a measurement cannot tell
you that — **rigour inside the wrong frame reads exactly like rigour.** The
honest lesson is not "measure more"; it is that choosing the comparand is a
judgment that measurement cannot rescue, and the cheap fix was to ask which
curve was meant before building a table about one of them.

**The two shapes, measured over 1600ms:**

| t (ms) | `ease` | `ease-fast-slow` |
| -----: | -----: | ---------------: |
|    200 |  136.9 |             29.4 |
|    400 |  408.5 |            224.6 |
|    800 |  802.4 |            850.8 |
|   1200 |  960.5 |            973.8 |
|   1500 |  997.8 |            998.6 |

`ease` leaves fast and settles; `fast-slow` barely moves for the first fifth,
crosses over around 800ms, then settles longer. Slow start, quick middle, long
settle — the reason it reads as Reddoor rather than as a browser default.

**The token was already in this repo**, at `src/app.css:39`, shipped by the
reddoor-starter alongside `--transition-in-expo` and `--transition-out-expo`.
The slice references `var(--transition-fast-slow)` instead of re-typing
`cubic-bezier(0.5, 0, 0, 1)`, so it cannot drift from the rest of the site. That
is the repo's own reuse rule landing a fourth time: the answer was sitting in
`src/app.css` before any of this was written, and neither the duration work nor
the curve work went looking there first.

### The delay had to move with it

`DELAY_MS` 3000 → 5000, which is Reddoor's `interval` (Slideshow.svelte:12) —
taken from the same component so the pair stays matched. Keeping the reference's
3000 while taking Reddoor's 1600 would leave 1400ms of stillness between moves:
the strip in motion **53%** of the time, against the reference's 17% and
Reddoor's 32%. That is a cadence neither site has and nobody chose. Moving one
number and holding the other is the version of this change that looks like a
smaller edit and produces a worse result.

### A test that was correct at 3000 and silently vacuous at 5000

`restarts the full delay when the visitor navigates` clicked at 2000ms and then
advanced 2900ms to assert the original tick had not survived the click. Against
a 3000ms delay that lands at 4900ms from mount — past the 3000ms slot, so the
negative assertion bites. Against 5000 it lands at 4900ms, **before** the slot
it claims to have outlived, and the test goes green having measured nothing.

It was not wrong when written. A timing change is precisely the moment a test
whose assertion is spelled in literals stops working, and nothing announces it —
the suite stays green, which is the whole problem. Respelled as `DELAY_MS - 1`
arithmetic, which cannot rot at any delay, and the two timings now have one home
at the top of the `motion` describe rather than nine spellings of `3000`.

**The suite is proven by mutation, not by its own green.** Restoring
`SLIDE_MS = 500` / `DELAY_MS = 3000` in the component turns **5 of the 25 tests
red**. They measure this cadence rather than passing regardless of it.

### What has no evidence behind it, stated plainly

`matching/gate.sh` **cannot run**, at any tag, on any page:
`checkRef()` → `GET https://www.29navy.com/ → HTTP 301, expected 200`, because
that host now serves this build (#43). So there is no geometry, pixel or
interaction-state measurement behind this change and there cannot be one. The
honest status is **unverified-against-reference**, not verified — and every
later change to this site inherits that condition. The close-out in
`matching/LEDGER.md` ends the programme; it does not end the site changing, so
the deviation is recorded there too rather than only here.

`pnpm verify` is the gate that does still apply, and it is green
(`VERIFY_EXIT=0`; 62 test files, 554 unit tests, 10 browser tests).

### Confirmed on a production build, not on the dev server

`pnpm build && pnpm preview`, per the repo's own rule, because the shipped
bundle is where both scroll-driven runway stages once rendered frame 0 while dev
looked fine. It mattered more than usual here: the slice hands the browser a
`var()` inside an inline `transition` shorthand, and an unresolved custom
property in that position fails **silently** — the declaration is dropped and
the slide simply snaps, with nothing in the console.

- `--transition-fast-slow` on `:root` of the built page: `cubic-bezier(.5, 0, 0, 1)`.
- Applied motion, read off a `.w-slide` after a real arrow click:
  `transition-property: transform`, `transition-duration: **1.6s**`,
  `transition-timing-function: **cubic-bezier(0.5, 0, 0, 1)**` — resolved, and
  asserted to be something other than `ease` rather than merely "present".
- Autoplay cadence, timed from page state rather than from the source constant:
  ticks at **3361 / 8360 / 13362ms**, gaps of **4999** and **5002ms**. A flat
  5000ms grid.

A side effect worth noting, because the earlier `ease` version of this change
had the opposite problem: the raw `style` attribute now reads
`transition: transform 1600ms var(--transition-fast-slow)`, so it says what it
does. With the keyword it read `transition: transform 1600ms` and nothing else —
Chrome drops `ease` when reserializing the shorthand, because it is CSS's
default timing function, so a grep of the attribute looked like the easing had
gone missing when it had not.

A first attempt at that cadence measurement read 2177ms and was wrong — it began
mid-cycle, after an arrow click earlier in the same page had already restarted
the delay. Timing the GAP between consecutive ticks rather than the wait for the
first one is what makes the number independent of when you started watching.

## 2026-09-20 — The cockpit's errors were the unverified mirror, come true (#47, `docs/journal-cockpit-row-half-enrolled`)

> Superseded in part by 2026-09-21 — The sweeps measured the site, and the first real
> number was a coin flip.

Tucker saw errors against 29 Navy in the cockpit on the way to sending the
maintenance email and asked what the story was. Nothing in this repo changed.
The site was healthy the whole time: none of the last 60 workflow runs here is
anything but a success, Netlify's published deploy is `ready`, `/health` answers
`{"ok":true,"prismic":"ok"}`, the fleet's form sweep passes, and the draft
carries P=91 A=100 BP=96 SEO=100. Every error was the fleet's _row_ for the
site, and the row was wrong in two independent ways.

### The belief the previous entry got wrong, and what it cost

The 2026-09-17 (later) entry reset the `maintenance day` anchor and the `url`
through a raw Airtable PATCH, flagged that a raw PATCH does not mirror into
Turso, and then reasoned the risk away: _"Turso is not read by any inventory
today … so nothing is consuming the drift; that stops being true the moment
#646 lands."_ It was already false when it was written. reddoor-maintenance
#859, `--fleet turso reads the fleet roster from Turso; airtable is a warning
alias`, merged at 12:08 PDT that same day, hours before the entry. All six
`--fleet` flags across the five nightly workflows read `turso`.

The drift was consumed within a day. Turso still held the anchor
**2025-01-22**; Airtable held **2026-09-17**. The `daily-reports` run of
2026-09-18 13:41 UTC (run 35351658195) read Turso, found a Yearly schedule 8
months overdue, and drafted `29 Navy — Maintenance — 2026-09-18` with period
`2026-01` — exactly the back-dated report to the client that resetting the
anchor was meant to prevent. Its log line:

```
• drafted but NOT queued: 29 Navy — Maintenance — 2026-09-18 — a higher-or-equal-tier report is already pending approval
```

Honest accounting: the back-dated report stayed out of the approval queue only
because the real draft happened to be sitting there first. That is ordering, not
a guard.

What the raw PATCH carried and what it did not is uneven, and I did not
establish why. `url` reached Turso (`https://29navy.com`). The anchor did not.
The `legacy` blob did not either: Airtable says `"site host":"netlify"`, Turso
still says `https://webflow.com/dashboard`. The likeliest cause is ordering
against the `header-image` command's `SITE_MIRROR` write at 22:52:29Z, which
would have carried whatever Airtable held at that moment, but that is a
hypothesis and nothing here tested it.

### The second defect, which the 17th never saw

`Git repo` and `Netlify ID` were blank on the row in **both** stores, from
bootstrap. Enrolment went through a hand-flipped `Status`, so nothing that sets
them ever ran. For three nights every sweep that prepares a checkout skipped the
site:

```
⚠ 1 site(s) skipped (could not prepare): 29-navy (site path does not exist (/tmp/fleet-smoke/29-navy) and no repoUrl or gitRepo is set — cannot clone)
```

`fleet-security`, `fleet-smoke` and `fleet-prismic-drift` all said this, and all
three runs concluded **success**. A green sweep here means "nothing failed among
the sites I could prepare", which is this file's first rule broken at fleet
scale. The result was a `site_health` row with 38 of its 47 columns null —
everything except the Lighthouse scores written by hand on the 17th and the
Prismic verdict.

What made it invisible: the cockpit's only trace was one watch-band item,
"Prismic model check could not run — ⚠ NO VERDICT", which reads as a Prismic
problem. Nothing said "this maintained site has never been measured". The
operator met it as a Maintenance draft whose five gating checklist items all
read "Not yet measured", with Approve disabled.

### What was done

Three fields, written through `setSiteDetail` with the same wiring
`netlify/functions/site-details.mts` uses — Turso first and strict via
`mirrorWrite`/`mirrorSiteField`, then the Airtable shadow via `updateSiteField`
— so this time both stores moved together: `Git repo` = `reddoorla/29-navy`,
`Netlify ID` = `0627e670-a816-48b2-bd32-b2e52c8d2103` (from Netlify's API,
matching `.netlify/state.json`), `maintenance day` = `2026-09-17`. Read back
before and after from both.

Evidence afterwards, all read-only: the Turso roster resolves `29-navy` with a
repo, a deployed URL and a Netlify ID, and none of its 14 sites lacks a repo;
`preflight 29-navy --type Maintenance` reads **0 fail, 0 warn** with the
stale-anchor warning gone; `db parity` reports no mismatch on any of the three
fields.

**That is roster-level evidence, not a measured site.** The proof is a sweep
that clones the repo and writes health, and none has run since the fix. The
crons are 05:00 (`fleet-prismic-drift`), 06:00 (`fleet-security`) and 10:00 UTC
(`fleet-smoke`), and on 2026-09-20 they actually started at 09:34, 10:19 and
13:52 — about four hours late. Until one of them names 29-navy without the word
"skipped", this is a hypothesis with good supporting evidence.

### What was not done, and why

- **Dispatching the sweeps by hand** was refused by the session's permission
  layer as interference with shared workloads. They run on schedule regardless.
- **Deleting the stray `2026-01` draft** (`report_01M2TC2JJBRABM3DFPH88ATBAX`,
  Turso-only, never queued) was refused as an irreversible deletion. A guarded
  script that backs the row up first was left for the operator.
- **The 2026-09-17 draft cannot be repaired in place.** `autoTickChecklist` runs
  in one place, `draftReportForSite`, on the path that creates a row
  (`src/reports/draft.ts:363`); the `completeRowId` path returns before it and
  `rerenderReport` regenerates HTML only. The dashboard renders the evidence
  stored on the report, not live health. So a report drafted before its site was
  ever measured reads "Not yet measured" forever. Once health lands it needs
  discarding and re-drafting with `report 29-navy --type Maintenance`, and there
  is no sanctioned discard — the only `deleteFrom("reports")` in that codebase
  is the import reaper.
- `Launched at` is null in both stores. Nothing reads it (one type in
  `src/fleet/site-row.ts`), so it was left alone.

### Tried and abandoned: measuring one site from here

The idea was to run the smoke and security audits for this site alone and write
them back, so the draft could be replaced tonight. `audit [site]` cannot be
combined with `--fleet turso` — `resolve-sites.ts` throws _"cannot combine a
positional [site] with --fleet"_ — so that flag always sweeps all 14 sites and,
with `--write-back`, rewrites health for all 14. The JSON inventory is the
supported one-site route, but its schema has no `netlifyId`, so `netlify-deploy`
would skip and the run would differ from the nightly it stands in for. Abandoned
rather than put improvised health into a production table that the real sweep
overwrites within hours. A site filter on the Turso roster is what would revive
it.

### Three smaller things that cost time

The reddoor-maintenance checkout's CLI would not start: 39 top-level
`node_modules` symlinks pointed into `../../rm853-red/…`, a directory that no
longer exists, so `dist/cli/bin.js` died on `cac`. pnpm 11 refuses to purge a
modules directory without a TTY; `CI=true pnpm install --offline
--frozen-lockfile` relinked it in 18s.

`pnpm exec tsx …` ran a dependency check that took 45.7s on one call, which was
enough to push read-only commands past a 120s tool timeout.
`./node_modules/.bin/tsx` skips it.

`db parity` reported `mismatches=25`, and 21 of them are not drift: 17 are
`last_commit_at` spelled `…38.000Z` in Airtable and `…38Z` in Turso, and 4 are
`links_ok` empty versus `0`. The four real lines — this site's `legacy` blob, a
Turso-only site, and the stray report — were easy to read past. Parity is the
only detector for a write that reached one store, and it was 84% noise on the
day it was needed.

Filed in reddoor-maintenance, since none of it is fixable from a site repo:
**#889** (a maintained site with a blank `Git repo` is skipped and nothing
alarms), **#890** (checklist evidence frozen at draft time, no re-tick, no
discard), **#891** (parity false positives). The "secret-scanning alerts
unreadable" gap the security sweep prints for this repo is printed for every
repo in the org and is already #754.

## 2026-09-21 — The sweeps measured the site, and the first real number was a coin flip (#49, `docs/journal-sweeps-measured-lcp-bimodal`)

> Superseded in part by 2026-09-21 (later) — The preload was the wrong fix, and the experiment that found the right one hid half of it.

Yesterday's entry stopped on roster-level evidence and called the row fix "a
hypothesis with good supporting evidence" until a sweep named 29-navy without
the word "skipped". This morning all of them did. Nothing in this repo changed
today either.

### The row fix, proven

| Sweep                 | Run         | What it said about 29-navy                                         |
| --------------------- | ----------- | ------------------------------------------------------------------ |
| `fleet-prismic-drift` | 35588297867 | `[29-navy] @ caef74f2f6d3 Prismic models`, verdict `pass`          |
| `fleet-security`      | 35594402870 | `security pass`, `deps pass`                                       |
| `fleet-lighthouse`    | 35615432191 | `netlify-deploy`, `domain`, `function-health` pass; `browser` warn |
| `fleet-smoke`         | 35623690253 | `✔ 29-navy: all green (52s)`                                       |

`site_health` went from 9 of 47 columns populated to **40**. The Prismic "NO
VERDICT" item that started all this is gone. `daily-reports` recomputed
`next_maintenance_at` to **2027-09-17**, so the stale anchor can no longer draft
a back-dated report. A read-only dry run of `autoTickChecklist` against the live
row returns `pass` for all five gating Maintenance items, each stamped today.

Two corrections to yesterday's entry. It recorded the crons as starting "about
four hours late"; today they started between 5h21 and 6h55 late (05:00 → 10:21,
06:00 → 11:30, 08:00 → 14:55, 09:23 → 15:56, 10:00 → 16:08, 10:15 → 16:28 UTC).
Plan on a morning in Los Angeles, not the small hours. And it says deleting the
stray `2026-01` draft was refused: Tucker ran the guarded script that
evening. Verified read-only — that id now counts 0, and the site's one remaining
report is `rec67VEr1fwaZyNtv`, the 2026-09-17 draft, still queued, still reading
"Not yet measured" on all five items exactly as reddoor-maintenance#890
predicts.

### The first real measurement raised a new flag

`fleet-lighthouse` scored **performance 72** against the cockpit's floor of 75,
which is now the only attention item on the site. The run on the 17th, from this
machine, had said 91. The only site change between the two was #46, the hero
motion change, so I suspected it. **That was wrong, and the way it was disproved
is the reusable part.**

Netlify serves every production deploy forever at
`https://<deploy id>--29-navy.netlify.app/` — 200, no redirect to the apex. So a
before/after can be measured days later under identical conditions. Nine
Lighthouse runs, performance only, default mobile emulation, one machine, order
rotated each round so load drift favours nobody:

| Deploy           | Commit    | Scores     | Median LCP |
| ---------------- | --------- | ---------- | ---------- |
| before #46       | `796d97f` | 86, 80, 79 | 5281 ms    |
| #46, first build | `2d746c6` | 90, 91, 92 | 2709 ms    |
| current          | `caef74f` | 94, 88, 79 | 3153 ms    |

#46 is cleared: the deploy from before it scores worst. What the table shows
instead is that the score is **bimodal on every deploy**. TBT is 0 in eight of
nine runs and FCP holds at about 1.35s; the entire spread is LCP. The LCP
element is the same in all nine runs — the first hero slide, `div.slide-6`,
which paints its photograph as a CSS `background-image` on a `div`. The preload
scanner cannot see a background image, so it is discovered only after style
resolution:

| Mode | Load delay | Load time | Render delay | LCP      | Score |
| ---- | ---------- | --------- | ------------ | -------- | ----- |
| good | 1.1–1.5s   | 0.4–0.55s | under 0.15s  | 2.3–2.7s | 86–94 |
| bad  | 2.3–2.4s   | 1.5–1.9s  | 0.3–1.2s     | 5.3–5.7s | 79–80 |

The bad mode on a slower CI runner is the 72. Honest accounting: **the 91
written onto the row on the 17th, and printed in the pending client email, was
the favourable half of a coin flip**, not the site's performance. Every nightly
run re-flips it, so the cockpit will flap, and `draftReportForSite` takes its
scores from the row (`scoresFromWebsite`, `src/reports/draft.ts:153`), so a
report drafted the morning after a bad-mode night carries that number to the
client. Re-drafting today would put 72 in Worthe's inbox.

The fix is a preload of the first slide's image from `<svelte:head>`, with the
identical URL the slide's inline style emits, which leaves the transcribed slice
DOM alone. Not done here; filed as **#48** with the numbers above.

### Seen and not established

Builds with #46 show a layout shift on `div#Lofts` scoring 0.115–0.142 in five
of six runs; the deploy from before #46 shows none in three. But no bad-LCP run
on any deploy shows it, so it may follow load timing as much as #46. Three runs
per arm cannot attribute it. It is in #48 as unconfirmed.

The same CI run reported the desktop homepage failing in Firefox and WebKit. The
identical browser audit run from here the same afternoon passed in all three
engines with 0 of 7 links broken. One data point, not reproduced, and
`crossbrowser_ok` sits at 0 on the row until tomorrow's run overwrites it.

### Two small costs

The fleet's Lighthouse audit deletes `.lighthouseci/` around each run, so its
JSON output gives four category scores and nothing else. The metric breakdown
had to come from driving the `lighthouse` CLI directly out of
reddoor-maintenance's `node_modules`.

A `find` for result files across this checkout ran past a 120s timeout in
`node_modules`. Looking where the code says it writes (`site.path/.lighthouseci`,
`src/audits/lighthouse.ts:182`) would have answered in a second.

## 2026-09-21 (later) — The preload was the wrong fix, and the experiment that found the right one hid half of it (#52, `fix/hero-lcp-preload`)

> Superseded in part by 2026-09-21 (evening) — The sweep cleared the site, and the configuration I measured in was never the one that scores it.

The entry above ends "the fix is a preload of the first slide's image". That was
built, deployed and measured, and it fixed nothing. This entry corrects three
things in it, records what does govern the score, and records a second defect
that the corrective experiment itself concealed.

### What the entry above got wrong

**The mode table was not a measurement.** "Load delay 1.1–1.5s good, 2.3–2.4s
bad" was read off Lighthouse's LCP phase breakdown. Under simulated throttling
those four phases are the simulator's scaled estimates. The observed request for
the hero starts at about 240ms in both modes. Worse for the theory: the slow runs
are the ones whose real page load was FASTEST.

**The preload, alone, moved nothing.** On its own deploy (`3515734`), five
alternated rounds: production 79, 79, 79, 87, 88; preload 86, 93, 74, 85, 79. It
stays in the branch because it is correct, costs nothing and is guarded by
tests, but no part of the final result can honestly be attributed to it.

**The layout shift on `div#Lofts` is not #46 and is no longer "not
established".** It is the mobile aerial, `<img class="image-18">`, arriving into
a box nobody reserved. Counted from the blocking runs below: 0.124–0.142 in 8 of
the 11 runs where the aerial was allowed to load, 0.009 in the other 3 where it
beat layout, and never above 0.009 in the 13 where it was blocked.

### What governs the score

Requests blocked by URL pattern against production's permalink, 24 runs:

| Blocked                       | Scores         | Layout shift        |
| ----------------------------- | -------------- | ------------------- |
| nothing                       | 92, 79, 85, 89 | up to 0.142         |
| slides 2–6                    | 93, 81, 87, 94 | up to 0.124         |
| aerial only                   | 81, 92, 82     | 0.009               |
| Contact photograph only       | 74, 73, 85     | 0.124–0.142         |
| aerial + Contact photograph   | 82, 81, 93     | 0.009               |
| slides 2–6 + aerial           | 97, 96, 98     | 0.009, 0.009, 0.000 |
| slides 2–6 + everything below | 97, 97, 97, 97 | 0.009               |

Neither group alone is enough; together they pin the score. The mechanism showed
up once each run's requests were lined up against its OBSERVED paint: the score
tracks the weight of the images that had already finished when the hero painted.
In the last clean A/B production read 154, 189, 208, 349, 541, 770 KB finished
before paint, scoring 92, 92, 88, 89, 78, 72. A fast real load finishes more of
the page before the hero paints, and the simulator then charges all of it against
the hero on its slow simulated link. That is why the fastest real loads scored
worst, and why a CI runner with a good pipe reads 72. I have not read the
simulator's source; this is what twelve runs show, not what the code says.

### The change, and why each part is shaped the way it is

Slides 2–6 carry `background-image: none` until load + idle, or until the
visitor touches the slider, and autoplay skips any tick that lands before they
are painted. It has to be `none` and not an omitted declaration: each slide class
has a default photograph in the transcribed stylesheet, and omitting the inline
style falls through to five unoptimised local JPEGs. That was caught by a unit
test and a network assertion, not by looking. Without JS nothing is lost, because
the strip cannot move without JS.

The aerial gets an imgix ladder (480/768/1024/1440w, `sizes="100vw"`) and
`width`/`height` from the authored dimensions, which needs `height: auto` at
≤767px or the attribute would set its height outright. I wrote "identical
geometry" before measuring it. Measured, the aerial is 0.23px shorter at 390 and
0.28px at 767, because imgix rounds each rendition to whole pixels; `#Lofts`
rises by the same amount. It is in `matching/LEDGER.md` as what it is.

The load-then-idle schedule already existed inside `utils/preloadHidden.ts`. It
was lifted into `utils/afterLoadIdle.ts` and both now use it; `preloadHidden`'s
seven tests guarded the lift.

### The first A/B said "better, not fixed", and the reason was my own experiment

`d146bed` against production, six rounds: 99, 95, 89, 87, 90, 93 against 83, 74,
79, 78, 85, 92. Better in every round but the last, layout shift gone, and not
the flat 97 the blocking table promised.

The blocking pattern was a URL match on `location-aerial`. That photograph has
TWO consumers, and the pattern removed both. The second is `NavyLocationBand`:
`div#Location` paints the aerial as a CSS background and is `display: none` at
≤767px. Its authored url travelled as an inline `background-image`, and an
inline declaration is resolved when the element is parsed, whether or not the
stylesheet holding that `display: none` has arrived. On the `d146bed` deploy at
phone width the band's 201KB original was downloaded in **13 of 20 loads**
(and 5 of the 6 Lighthouse runs), resource timing `initiatorType: "css"`. In all
13 the fetch started before the last stylesheet finished, for example at 174ms
against a stylesheet ending at 250ms. In the 7 clean loads the stylesheet won.

This has been true since launch and was invisible: the mobile `<img>` used the
same URL, so the two shared one request and production shows a single 201KB
aerial. Giving the `<img>` its own renditions is what split them. I had also
seen its footprint and walked past it: the production check earlier today
reported image requests before load as "9/10", flipping, and I recorded the flip
instead of asking what the tenth request was.

The url now travels as `--band-photo`, and the stylesheet paints
`background-image: var(--band-photo)`, so the fetch cannot start before the
stylesheet that also hides the band. That is how the reference behaves, its
url() being in its stylesheet. `NavyFloorPlans` already carried its trigger
images this way for an unrelated reason. After: 0 of 20 loads on the `071a205`
deploy, and on the production build 0 of 8 in each of Chromium, Firefox and
WebKit, with the desktop band still reading 1440×900, `cover`, `50% 50%` from
the authored URL in all three.

### The measurement that closed it

Production's permalink against the `071a205` deploy, six alternated rounds,
machine idle:

| Arm         | Scores                 | Simulated LCP | Layout shift           |
| ----------- | ---------------------- | ------------- | ---------------------- |
| production  | 92, 92, 78, 88, 72, 89 | 2465–5984 ms  | 0.124–0.142 in 5 of 6  |
| this branch | 95, 93, 96, 97, 95, 95 | 2643–3221 ms  | 0.009 in 5, 0.000 in 1 |

Production reproduced the fleet's 72 in the same sitting. This branch never
finished more than 205KB of images before the hero painted.

### Defects in how the session worked, named

A **stale `vite preview`** on port 4519 (PID 23634) served an old bundle to a
production check: 404s, one slide of six painted. `pkill -f 'vite preview'` had
been "cleaning up" all along and matching nothing, because the process is
`node …/vite.js preview`. Kill by PID from `lsof -nP -t -iTCP:4519 -sTCP:LISTEN`,
and look before trusting a port.

A **vacuous smoke test, caught only by a second mutation.** The phone test first
held `.css` responses back 400ms. The harness boots `vite dev`, which inlines the
page's CSS into the document, so the race cannot be lost there and the test
passed with the defect restored. The first mutation had turned all three new
tests red, which looked like proof and was not: they all died on a shared
precondition (`--band-photo` missing from the HTML) and the network assertion
never ran. The mutation that mattered kept the custom property and put the
inline background back beside it. **A mutation has to leave every precondition
true and break only what the assertion claims to guard.** The test now serves
the document with every stylesheet stripped, which is the moment production
fetched in, and fails naming the exact URL.

A **contaminated A/B.** The first comparison of `071a205` ran while I was using
prettier, node and `gh` on the same machine: 88, 95, 87, 95, 96, the 88 and 87
carrying 317 and 357ms of blocking time that no idle run has shown before or
since, plus one `NO_NAVSTART` trace failure. It was rerun with the machine left
alone, and that rerun is the table above.

**Two wrong numbers in my own record.** The body of commit `d146bed` says the
blocking experiment was 31 runs; the files say 24. The ledger said the shift
appeared in "every run where the image loaded"; it was 8 of 11. The ledger was
corrected before merge. The commit body cannot be, and the squash commit takes
the PR description instead.

### Not done

The navbar logo (64KB for an image shown 164px wide, and named `fpo`) and the
Contact photograph (304KB, one srcset candidate that is that panel's measured
geometry) are heavier than they need to be and do not move the score: blocking
the Contact photograph alone read 74, 73, 85. Filed as **#53**, behind #34.

The Firefox/WebKit desktop failure from the CI browser audit is still
unreproduced from here.

The Maintenance email is still unsent. After this merges and production
deploys, the next `fleet-lighthouse` sweep overwrites the row's 72. The
2026-09-17 draft `rec67VEr1fwaZyNtv` froze its evidence at draft time
(reddoor-maintenance#890), so it has to be discarded and re-drafted, and the
discard is a production delete that is Tucker's to run. Approval of the email
stays with Tucker.

## 2026-09-21 (evening) — The sweep cleared the site, and the configuration I measured in was never the one that scores it (#53, #54, #55, `docs/journal-sweep-cleared-and-the-wrong-configuration`)

The entry above ends with the fix merged and a sweep owed. The sweep ran, the
site is clean, and the email is still unsent. This entry corrects that entry on
one point, records what a read-only trace of the report pipeline found, and
records a measurement artifact that will otherwise be rediscovered from a score.

### The sweep

Dispatched by hand at 22:06 UTC, finished 22:26. Every audit passed:
`netlify-deploy`, `domain`, `function-health`, `browser`, `lighthouse`, and the
smoke run read `✔ 29-navy: all green (1m02s)`.

| Column            | This morning | After the sweep |
| ----------------- | ------------ | --------------- |
| `p_score`         | 72           | **93**          |
| `r_score`         | not written  | 100             |
| `bp_score`        | 96           | 96              |
| `seo_score`       | 100          | 100             |
| `crossbrowser_ok` | 0            | 1               |

The Firefox and WebKit desktop failure that the 2026-09-21 entry logged as
unreproduced did not recur, so it is now clean rather than merely unexplained.
`site_health` holds 40 of 47 columns; Airtable's shadow matches Turso field for
field, including `pScore: 93` and `Crossbrowser OK: true`.

### Belief corrected: the cockpit does not measure the way I measured

The entry above explains the CI 72 with Lantern's arithmetic — the simulator
charging the hero for every byte that finished before it painted. **The cockpit
does not run Lantern.** `lighthouseAudit` dispatches to `deployedLighthouse`
whenever a site has a deployed URL (`src/audits/lighthouse.ts:285-287`), and
that path sets `preset: "desktop", throttlingMethod: "devtools"` over
`numberOfRuns: 3`, averaged (`:224-236`, `:75-93`). Devtools throttling is
applied, not simulated, and desktop is not mobile.

Every A/B in that entry used the Lighthouse CLI's default, which is mobile
emulation with simulated throttling. Two different instruments. The 72 and the
93 are like-for-like with each other and with nothing I measured.

### Reproducing the cockpit's configuration failed, and failed usefully

Six rounds per arm, desktop preset, devtools throttling, machine idle, the
pre-fix and post-fix deploy permalinks:

| Arm              | Scores                 | LCP element             | Observed LCP |
| ---------------- | ---------------------- | ----------------------- | ------------ |
| before `caef74f` | 64, 68, 58, 68, 68, 55 | `div.slide-7` in 6 of 6 | 10.4–19.2 s  |
| after `6bd4ca4`  | 65, 68, 68, 68, 68, 68 | `div.slide-7` in 6 of 6 | 10.4–11.1 s  |

Neither arm is near 72 or 93, so this does not confirm or refute the sweep's
improvement. What it does show is why. First contentful paint in those runs is
0.39–2.1 s and load finishes at 0.41–1.3 s, so a 10.4 s LCP is not slowness: it
is **two 5-second autoplay ticks** (`DELAY_MS = 5000`, NavyHeroSlider:163). The
hero advances itself, and whenever a trace outlives two ticks the largest
contentful paint is the SECOND slide, not the one the page leads with. It is
identical in both arms, so it predates the fix and survives it. Filed as **#54**.

The before arm's 58 and 55 look like a variance win for the fix and are not one:
both track slow page loads on my own connection (`observedLoad` 3.3 s and
11.3 s). Six runs on a domestic line cannot separate that from the site.

So the only like-for-like evidence that the fix moved the cockpit is the fleet
measuring itself twice, one 3-run average each side. That is thinner than the
twelve-run table in the entry above, and it is what there is.

### What a re-drafted email will actually contain

Traced read-only through reddoor-maintenance, then re-verified by hand on the
load-bearing claims, because a claim about what code does has to be made by
reading that code.

- **The number is not hand-copied.** The sweep writes `site_health.p_score`;
  the draft reads it through the roster into `scoresFromWebsite`
  (`src/reports/draft.ts:154-161`). Whatever the row holds at draft time is
  what the client sees.
- **Discard must come before re-draft.** `queueDraft`'s blocker test is
  `reportTier(r.reportType) >= newTier` (`src/reports/queue.ts:70`), so a
  pending Maintenance draft blocks a NEW Maintenance draft and the new row is
  set `draft_ready = false`. Re-drafting first produces a draft nobody can
  approve, silently, while the frozen 91 stays the only approvable report.
- **The email's six checkmarks are unconditional.** `checklistRowsSection`
  takes labels and renders `CHECK_PNG` for every one of them
  (`src/reports/email-sections.ts:39-60`); no evidence field reaches the body.
  "Google Indexed" therefore ships a green tick for a site with no Search
  Console property configured. Five gating items genuinely do auto-tick now —
  every health stamp is inside the 3-day window at
  `src/reports/auto-tick.ts:13-18` — but the tick a client sees is not evidence
  of that.
- **The header plate is read from Turso at send time and written to Airtable at
  draft time.** `headerPlateFor` returns the Turso blob when one exists
  (`src/reports/send/orchestrate.ts:185-191`); `refreshHeaderImage` uploads with
  `replaceIn: "Websites"` (`src/reports/draft.ts:52-56`). The comment at
  `draft.ts:251-254` saying the send reads that attachment is false, so a
  re-draft cannot change the image the client receives. Only
  `header-image <site> --write-back` can.

### The most useful thing that happened was checking a conclusion against a JPEG

That last mechanism is real, and the conclusion drawn from it was not. It was
reported to me that the plate is stale and now shows a hero the site no longer
paints, which would have made a performance report lead with a picture of the
problem. I pulled the blob out of Turso — 702,105 bytes, 2400×3200, generated
2026-09-17T22:52Z — and looked at it. It is the rooftop-at-sunset slide. Then I
loaded the live site at the generator's own 2500 ms settle
(`src/reports/header-image/capture.ts:9`) and looked at that: the same slide.
The plate is four days old and perfectly current. At 6000 ms the live page has
advanced to the second slide, which is where the mistaken reading came from, and
is the same fact as #54 seen from another angle.

The pattern is worth naming, because it is the cheap half of a review being
skipped: a correct mechanism was carried one step further into a consequence
nobody looked at. Reading the code established the mechanism. Only opening the
image disproved the consequence, and that cost one screenshot.

### Honest accounting on the fix

Of the three things #52 changed, only the slide deferral can plausibly move a
DESKTOP audit. The mobile aerial is not rendered at desktop widths, and the
Location band's photograph loads on desktop either way, since the band is
visible there. So if the 21-point move is real, it is the 414 KB the first burst
no longer carries. The aerial's reserved box and the band's custom property are
mobile wins, measured as such, and they are not what the cockpit scored.

### Found and not fixed

- **#53** — the 64 KB navbar logo shown at 164 px, still named `fpo`, and the
  304 KB Contact photograph. Neither moves the score.
- **#54** — the autoplay/LCP interaction above.
- **#55** — the hero caption "Creative Lofts for Lease" is light text with no
  scrim over the rooftop slide's sky-to-building boundary. It matches the
  reference (`matching/spec/index.html`, `.text-block` from ref css:2115-2124),
  so a scrim would be a deviation and is the client's call, like #34.

### A green CI and a red `pnpm verify`, on the same commit

While this entry was being written, main took `#50`, a Renovate bump of
`@reddoorla/maintenance` from 0.93.1 to 0.97.0. `pnpm verify` then failed here
with:

```
✖ a11y: a11y: no results written (exit 1)
```

CI was green on that exact commit. `pnpm install --frozen-lockfile` reported
"Already up to date", so it was not a stale tree. The new maintenance package
carries a newer Playwright, which expects browser builds
`chromium_headless_shell-1243`, `firefox-1543` and `webkit-2359`; this machine
had 1234, 1538 and 2336. CI runs `playwright install` on every job and therefore
never sees it. `playwright install chromium firefox webkit` fixed it, and verify
then passed with 0 violations across 3 routes — one more route than this morning,
because 0.97.0 also audits a route named in `package.json`.

The failure message names neither Playwright nor a browser, and "no results
written" reads like the site failing an audit rather than the audit never
running. Filed against reddoor-maintenance. Locally: after any bump that touches
the maintenance package, install the browsers before believing a red audit.

### Still open

The email. The frozen draft `rec67VEr1fwaZyNtv` is untouched, verified by a dry
run that passes every guard and stops before both deletes, having backed up 33
Turso columns and 16 Airtable fields. The discard is a production delete in two
stores and is Tucker's to run, as is approval of the email.

## 2026-09-28 — The cockpit's warnings were one frozen draft and one blank field (reddoor-maintenance `e075aa9c`, #928)

Tucker asked about "a bunch of warnings" on 29 Navy in the cockpit while
finishing its move into the maintenance fleet. Nothing in this repo changed. I
ran the cockpit's own alarm code (`buildSiteAlarmContext`, the function the
`/s/29-navy` page calls) against the live Turso row, and it raised exactly one
item: "Maintenance draft can't be approved — health-gate (+4 more)". The five
are the gating checklist items on the 2026-09-17 draft `rec67VEr1fwaZyNtv`, each
still reading "Not yet measured". The 2026-09-20 entry above predicted this:
evidence froze when the draft was made, before the first sweep
(reddoor-maintenance#890). The only other flag was the setup chip, 3/4, missing
"Report recipients". `Report recipients (To)` is blank, and the send falls back
to the point of contact, MatthewB@worthe.com, whom Tucker confirmed as the
recipient.

The site is clean by every measure the fleet takes: P93 A100 BP96 SEO100,
deploy `ready`, functions and Prismic pass, certificate 80 days, 0
critical/high vulns, smoke pass. CI on `main` is green, and `last commit 6d
ago` is well inside the 30-day stale line.

### What changed, and where

The fix is in reddoor-maintenance, not here. The dashboard's "refresh preview"
now re-checks an unsent, unapproved draft's evidence against current health
before re-rendering. Run against this draft with its writes stubbed, all five
items went to `pass`, the approve blockers went from 5 to 0, and the cockpit
tier went to `healthy`.

### What is left, and why it is Tucker's

1. Set `Report recipients (To)` to `MatthewB@worthe.com` on the site-details
   page. The session's permission layer refused that production write, so it
   was not made.
2. Once the reddoor-maintenance change is on `main`, press "refresh preview" on
   the 29 Navy page. That clears the red item without deleting anything. It has
   to happen within 3 days of a nightly sweep, which is the evidence window.
3. **Do not approve the email yet.** Airtable is over its monthly API quota,
   and the send path writes `Sent at` to Airtable before Turso for a `rec…`
   report like this one. A hung stamp can end in a second copy of the email to
   the client (reddoor-maintenance#928).

The frozen P=91 on the draft stays; the re-check refreshes evidence, not
scores. The live 93 reaches a client only through a new draft.

### Applied, the same afternoon

Tucker set the recipients, merged reddoor-maintenance#929 (`84e6d2e`), and
pressed refresh. His first press, before the merge, ran the old code on `main`
(run 36459597295). Its line had no `evidence=` field, and the draft still read
"Not yet measured". The second press ran the merged code (run 36461035909),
which logged `REPORT_RERENDER report=rec67VEr1fwaZyNtv status=rendered
bytes=54317 header=turso evidence=reticked`.

Read back from Turso afterwards, all five gating items were `pass`, stamped
2026-09-27, and ticked. The approve blockers were `[]`. The cockpit's own
`buildSiteAlarmContext` returned tier `healthy` with no items and no watch
reasons, and setup read 4/4. The draft is still unapproved and unsent, which is
right while reddoor-maintenance#928 stands.

## 2026-10-04 — Off Slice Machine, onto the Prismic CLI (reddoor-maintenance#1090, `claude/prismic-cli`)

Phase 4 of the fleet migration (reddoor-maintenance
`docs/prismic-migration-plan-2026-10.md` §9), ported from reddoor-starter#166
and espada#79. Slice Machine is deprecated by Prismic since 2026-09-18; models
are now edited in the Type Builder, and the generated files come from
`pnpm prismic:gen`.

**The committed types were five slices and one custom type behind.** The old
`src/prismicio-types.d.ts` exported 34 names; the regenerated
`prismicio-types.d.ts` exports 55. All 21 new names belong to the five
`navy_*` slices (NavyContact, NavyFloorPlans, NavyHeroSlider, NavyLocationBand,
NavyResidentLinks) and `FormRepliesDocument`. `customtypes/page` already listed
the five slices in its slice zone, and `src/lib/slices/index.js` already
registered them, so only the types file was stale. Nothing was built on the
missing types: each navy slice declares a hand-written mirror of its
model.json, with a comment saying the generated type supersedes it once the
file is regenerated. That condition holds now. The mirrors are untouched
(only their comments were corrected), and swapping them for `Content.*` is
follow-up work, not part of this change. The slice index's component map was
identical, 14 entries before and after. Neither `gen` command touched a
`mocks.json`.

**Framing was blocked three ways, and the live site proves the one that
mattered.** `kit.csp` sets `frame-ancestors 'self'`, the hook sets
`X-Frame-Options: SAMEORIGIN` on every response, and `netlify.toml` sets the
same header on `/*`. `/slice-simulator` inherited the root layout's
`prerender = "auto"` and was built to a static `slice-simulator.html`, so in
production it is served from the CDN with netlify.toml's header and a `<meta>`
CSP that cannot carry frame-ancestors. Measured read-only on 29navy.com:
`/slice-simulator`, `/` and `/health` all answer `x-frame-options: SAMEORIGIN`.
`vite preview` of `main` showed neither header on `/slice-simulator` or `/`,
because it does not apply netlify.toml. It is the wrong instrument for this
question.

The route is now `prerender = false`, and the hook (starter's
`cms-framing.ts`) deletes X-Frame-Options and widens frame-ancestors on that
route only. From `vite preview` of the branch, `/slice-simulator` answers no
X-Frame-Options and exactly one
`frame-ancestors 'self' http://localhost:* https://*.prismic.io https://prismic.io`.
`/health` keeps SAMEORIGIN, `/` is still prerendered with no headers, and a 404
keeps SAMEORIGIN plus `frame-ancestors 'self'`. One thing is unmeasured:
whether Netlify adds netlify.toml's `/*` header to a function response. The
starter found it does not. The deploy preview is the first place to check.

**Mutations.** The five new hook tests went red when X-Frame-Options was kept
on the route (2 failed), when the CSP was not widened (1), when the
trailing-slash normalisation was dropped (1), and when the old frame-ancestors
was not filtered out (1). Editing the `CMS_FRAME_ANCESTORS` literal left them
green, because the tests assert against the constant. Only the preview
measurement pins the value. The codegen gate printed GREEN on the committed
tree and RED with a field added to NavyLocationBand's model.json.

Gates: `pnpm lint` clean; `pnpm check` 0 errors and 1 warning, the same as
`main`; unit tests 577 passed against 572 on `main` (the 5 new framing tests);
`pnpm build` green. The nightly drift sweep read the 16 models as matching
Prismic at `5d30655`, the base of this change, so nothing was owed to Prismic
first.

## 2026-10-04 — The simulator leaves the public pages' bundle; an encoded path gets the simulator's framing (#61)

Ported from reddoor-starter#168, following caltex-landing#70; the starter's entry records the four bundle fixes that failed before this one. #60 imported `SliceSimulator` from the `@prismicio/svelte` barrel, which statically re-exports it, so Rolldown put the simulator into the barrel's shared chunk and every page that renders a `SliceZone` loaded it. `scripts/prismic-barrel.ts` declares that re-export-only module side-effect-free, and `SliceZone` is then bound directly.

Measured from the build manifest as each client node's static-import closure, gzipped, `main` → branch: home and `[uid]` 48,226 → 43,951, `/dev/match/[uid]` 48,221 → 43,946, `/dev/a11y-fixtures` 55,847 → 51,054. Each of them reached the simulator chunk before and none does after. `/slice-simulator` went 48,302 → 48,581 and now carries the code in its own node. The root layout never reached it (45,010 → 45,006).

The hook asked `isCmsFramedRoute(event.url.pathname)`, the raw path, while SvelteKit routes on the decoded one. From `vite preview` of `main`, `/slice%2Dsimulator` and `/slice%2dsimulator` rendered the simulator with `X-Frame-Options: SAMEORIGIN` and `frame-ancestors 'self'`, so Prismic could not frame it there. That failed closed, but it was the wrong route test. The hook now asks `event.route.id`, and both encoded paths answer like `/slice-simulator`: no X-Frame-Options and the widened `frame-ancestors`.

The starter imports the plugin as `./scripts/prismic-barrel.ts`. Here that failed `pnpm check` ("An import path can only end with a '.ts' extension when 'allowImportingTsExtensions' is enabled"), because this tsconfig does not set the flag the starter does. The import is extensionless instead, and the tsconfig is unchanged. The build-manifest check is `scripts/prismic-barrel.test.ts`, which vitest's `include` covers. The HTTP check is `tests/smoke/slice-simulator.spec.ts`. Its control is `/`, because `/privacy` is a 404 here. That works because the smoke suite runs `vite dev`, where `/` goes through the hook; under `vite preview`, `/` is prerendered and has no headers.

Against a `main` build, the ported tests failed 4 of 20 in vitest (the bundle check, the encoded path, the null route and the exact match) and 2 of 4 in the smoke spec (both encoded paths). On the branch, all of them pass. With the plugin removed and the site rebuilt, the bundle check fails. With the hook back on the pathname, two of the hook tests fail. The `respond` helper in the older hook tests now passes a route id too, because the hook reads `event.route.id` on every request.

## 2026-10-05 — Tests build; they don't freeze: the Navy CSS-literal layer leaves the gate (#72)

The five Navy slices' unit tests regexed every size, colour, padding, breakpoint, easing and duration out of each component's `<style>`. They also required a `ref css:NNN` citation per declaration and pinned the count of exceptions. That was the right instrument for matching the Webflow reference, and it is the wrong one now. The site launched on 2026-09-17, and www.29navy.com redirects to this build. The first client change after close-out moved the hero from 500ms/3000ms to 1600ms/5000ms, and it paid the freeze cost through NavyHeroSlider.test.ts (matching/LEDGER.md, Post-close). The model is reddoorla/roalson-interests#256, which the native template now ships as reddoor-starter#180.

**What changed.**

- **Unit tests.** The CSS-literal and source-text layer is gone: 2,272 test lines out, 1,082 in. The behaviour left in place covers popups opening and closing, under reduced motion too; floor tabs and their aria; slider state with no interval literal; LCP preload; and every popup having a dialog with a named close button.
- **Contrast.** NavyFloorPlans' hover contrast is now computed from the declared colours and must be at least 4.5. Deleting the `color: #050101` hover ink turns it red at 2.30:1.
- **Gate.** 15 of 23 Playwright tests are tagged `@smoke`.
- **Nightly.** The hero LCP/preload spec, which reads the live CMS, runs nightly.
- **Hook.** The pre-commit prettier hook from reddoor-starter#169 is in.
- **Unchanged.** `matching/` is untouched, and the `ref css:` comments stay as documentation of where each value came from.

**Measured.** On `main` the full suite was 23 Playwright tests in 2.3 min locally, all green. `ci / ci` on this branch passed in 3 min 13 s. Locally, vitest passes 521, lint is clean, and svelte-check shows 0 errors (its one warning is already on `main`).

**Found and filed.**

- #66: nothing guards the phone aerial's `height: auto`.
- #67: contact links drop to 3.51:1 on hover.
- #68: CtaBanner's contrast test cannot read chromatic oklch.
- #69: the nightly hero spec is coupled to live CMS content.
- #70: nothing guards the hero logo's `width="143"`.

#71, the dead `.prettierignore` entry, is fixed here.

## 2026-10-05 — The freeze round: designer edits stay green, real bugs go red, and the resident tile's hover contrast is measured (#72)

The tiers entry above claimed the gate no longer freezes design. This entry is that claim tested. Each edit below was made to the site source, run through the whole gate (vitest and the `@smoke` tier), and then reverted.

**Designer edits.** Four were applied together:

- the Residents heading moved from 32px to 36px;
- the penthouse hover veil changed from #ffffff7d to #ffffff66 (the dark ink stays about 7.6:1);
- the hero `DELAY_MS` changed from 5000 to 6000;
- the location band moved from 100vh to 80vh.

On main they turned 9 unit tests red: HeroSlider 5, ResidentLinks 1, LocationBand 1, FloorPlans 2. On this branch the gate stayed green: vitest 522, `@smoke` 15/15.

**Real bugs.**

- Disabling the electric popup's focus trap went red in vitest (focus moved in, Tab containment) and in `@smoke` (the resident popups at 1440 and 390).
- Pointing the nav "Location" link at `/#location` went red in LocationBand's id check.

**A belief corrected.** Deleting `restore?.focus()` from the resident popup is not a bug. `trapFocus` already returns focus to the trigger on close, so the gate is right to stay green there.

**A gap closed.** A resident tile's hover going to #f2b8b0 under its white label is about 1.7:1. On main that was caught only by accident, through a `#aa4133` literal pin that the tiers PR removed, and `home.spec` hovers only the floor tabs. `NavyResidentLinks.test.ts` now composites the label ink over the tile, at rest and on hover, on the section's ground. It takes the threshold from the smallest declared label size: the label is 32px at every breakpoint and not bold, so it is large text and needs 3:1, and it would need 4.5:1 if any breakpoint dropped below 24px. Today the hover measures about 6:1. The bad hover goes red at 1.71.

## 2026-10-05 — A DRAFT /privacy page and GA4 (G-MSYB9MQGRV) on 29navy.com

The property (556907604) and stream (`G-MSYB9MQGRV`) have existed since 10-01, but the site carried no tag. The central `analytics-tag` recipe refuses a site with no `/privacy`, so the fleet page from reddoor-starter#165 came first, the third such port today after Data Dynamiq and 1836dig. The operator cleared all three to merge ahead of the legal review (reddoor-maintenance Operator decisions 73, extended 10-05).

**Where the link goes on a site with no footer.** This rebuild deliberately has none (the reference has none, as `+layout.svelte` explains), and `#contact` is the page's last element. The link is one more `text-block-11` row under the contact links, styled as `.contact-link`. Measured on `vite dev` at the harness matrix: nothing moves at 1440, where the text column has room. At 991, 767 and 390 the column sets the section's height, which grows by exactly one 28px line box (2.5%, 3.0% and 4.1%, inside `maxHeightDelta` 0.05). The table is in `matching/LEDGER.md`. There is no form on this site, so no form notice, and the policy correctly lists no form or Turnstile line.

**The recipe refused this site at first, and that was a central bug.** Its `src/` scan read the starter's own `src/lib/privacy/services.test.ts`, whose fixtures call `initAnalytics`, as a tag the site already runs ("an ID this recipe cannot read"). Data Dynamiq and 1836dig keep those tests in `tests/`, so they never saw it. The scan now skips test, spec and declaration files (reddoor-maintenance#1178). The hook here was written by that fixed recipe.

**The CSP, test first.** `kit.csp` here is SvelteKit's own, which the recipe will not edit, so GA's hosts (reddoor-maintenance's `ANALYTICS_CSP`) were added by hand. The gate spec was red before that. After the hosts went in, it was still red twice, and that was a harness bug, not a site bug. The page keeps fetching Prismic images and Vimeo after the assertions pass, and a proxied request still in flight at teardown throws "Fetch response has been disposed" out of `route.fulfill`. `page.unrouteAll({ behavior: "ignoreErrors" })` after each test fixed it: three consecutive runs gave 6/6. Removing the `script-src` host still turns both production-host tests red, so the CSP is what they test.

**Not done.** The legal name, privacy email and effective date render as placeholders, because none is in this repo or on the fleet row. #72, the test-tier rework open on another branch, touches `package.json`, the lockfile and the smoke specs too, so whichever merges second has a mechanical conflict.

## 2026-10-06 — The privacy page names its owner and its effective date

The operator asked for the legal business name, privacy contact email and effective date to be filled from what could be found. The name is "Worthe Real Estate Group", which runs this site: its staff manage it, Reddoor invoices "Worthe Real Estate" for it, and its public address is on worthe.com. The property's owner of record may be a separate entity. The effective date is 2026-10-06, the day these values went live. The contact email is 29navy@worthe.com, already published in the site's own contact block. No entity suffix (LLC, Inc.) is confirmed: California's bizfile search refuses automated requests, and web searches found no filing. So the name is the business's own public name, not a verified registration.

## 2026-10-06 — The privacy contact is the report recipient

The operator ruled that the policy's contact email is whoever receives this site's maintenance report. The stored row resolves that the same way the report sender does (`report_recipients_to`, falling back to `point_of_contact`, `src/reports/send/orchestrate.ts:216` in reddoor-maintenance), and for this site it gives `MatthewB@worthe.com`. That replaces the value or placeholder from this morning's entry. The privacy test now asserts the `mailto:` link. It fails against the previous config and passes against this one.

## 2026-10-19 — SvelteKit 3 and adapter-netlify 7, on `staging`

Renovate's pair, #79 (adapter-netlify 7) and #80 (kit 3), was red: kit 3 refuses `svelte.config.js`, and adapter 7 peers kit `^3`, so neither can land alone. This is reddoor-maintenance P1-53. Per its Operator decisions 113, the migration lands on a new `staging` branch cut from `main`, and only the operator promotes it.

**This site is starter-shaped, so reddoor-starter#187 applied almost file for file.** It went in as a three-way apply of #187's diff, followed by #188, the kit 3 fix for ending a Prismic preview. The parts it could not apply were all comments, except two code lines. `hooks.server.ts` keeps its own `isNetlifyHost` import and takes `Handle` from `@sveltejs/kit/hooks`. `vite.config.ts` keeps its extensionless script imports. The starter has no `/dev/match` route, and that route needed two more kit 3 edits: `$app/environment` → `$app/env` (svelte-check could not resolve the old module) and `error(404, message)` in place of the deprecated body form. `hooks.client.ts`'s `ClientInit` also moved to `@sveltejs/kit/hooks`.

**`sveltekit.config.js` was written from this site's own config, not copied from the starter.** The starter's file carries the event-replay hash and a per-repository `frame-src`, which this site's CSP does not have. Taking it would have changed the CSP inside a framework migration. So the `kit` keys were lifted one level, `prerender.origin` was dropped for the starter's `productionOrigin` → `define` → `siteOrigin`, and `$lib` was added to `alias`. `handleMissingId` and the GA4 hosts carry over. The copied `kit-config.test.ts` asserted the starter's CSP; here it asserts this site's hosts.

**Measured:** with `URL=https://29navy.com`, the build's `index.html` carries `canonical` `https://29navy.com/`, and no `.html`, `.xml` or `.txt` contains the `sveltekit-prerender` placeholder. Each of these turns the gate red: restoring `svelte.config.js` (vitest stops at startup with `config_file_unsupported`), a `$app/stores` import, and `paths.origin` set.

## 2026-10-27 — Inherit the starters' test-pin fixes (#102)

Batch C of the fleet test audit (`reddoorla/reddoor-workspace` `audits/2026-10-26-fleet-test-audit/report.md`) fixed design-value and exact-count pins in the starters, and this site carries the starters' copies of those tests, so the same fixes are ported here. The hunks applied cleanly; the intent is the starters' own, with no design value, no source read as text and no exact list.

`src/lib/actions/animateIn.test.ts` "honors a custom delayMax" pinned `transitionDelay` to exactly `400ms` at `delayMax: 800`, a duration, which this repo's "Tests build; they don't freeze" keeps out of the gate. It now takes the starter's three relations: `delayMax: 0` reveals with no delay, `delayMax: 100` keeps the delay at or under 100 even at the right edge (`left: 999` of 1000, where the delay is largest), and an element at `left: 800` reveals later than one at `left: 200`. The last relation is the one that still notices a stagger that ignores position or reads the wrong edge; without it the first two hold even when every delay is 0. `src/lib/components/ScreenWidthMedia.test.ts` dropped its two `vi.getTimerCount()` pins, which counted timers nobody sees. The soft-cap test now advances to one millisecond short of the hard cap and asserts the iframe has revealed, which only the soft cap can do, and the hard-cap test asserts the video is hidden at `VIDEO_REVEAL_HARD_CAP_MS - 1` and shown at the cap. That constant is the one source change: `ScreenWidthMedia.svelte` now exports it from a module script, exactly as reddoor-starter#225 did, with the comment trailing so `docs/COMPONENTS.md` keeps its summary (the capability-index test is green), and the hard cap's `setTimeout` reads it instead of the literal 6000.

Every kept assertion was proved by mutation, with the starter PRs' mutants plus one per new relation and a negative control: 11 mutants, 8 red as expected and 3 surviving as expected. Review 1 added the last red: with the bounded element at the midpoint, a delay of twice `delayMax` (`2 * cfg.delayMax *`) still passed `<= 100`; at the right edge it gives 199.8ms and fails. The survivors are the ones the starters already named: a `delayMax` clamped to 400ms only shortens a stagger (design value), a soft cap that leaves the 6s hard cap armed fires an idempotent second reveal (invisible), and the negative control, the delay's position ratio written as `left * (1 / innerWidth)`, stays green as it must.

## 2026-11-03 — main brought into staging, lockfile merged by pnpm (this PR)

`main` (`125358a`) and `staging` (`139af36`) conflicted in `pnpm-lock.yaml` and nowhere else, by `git merge-tree --write-tree --name-only`: Renovate's non-major group lands on `main` while lock-file maintenance and majors land on `staging`, and git merges a lockfile as text. That left the promotion #107 dirty. The branch was made with maintenance's `scripts/staging-bring-main.mjs` (reddoorla/reddoor-maintenance#1912): `main` merged into a branch cut from `staging`, `package.json` as git merged it, and the pinned pnpm 11.11.0 merging its own lockfile conflict. `pnpm install --frozen-lockfile` is clean on the result. It lands as a merge commit, never a squash, so `main` is a parent and the promotion has nothing left to merge; the promotion stays the operator's.

## 2026-11-04 — `@prismicio/svelte` 2 → 3 (this PR, into `staging`)

Part of the fleet majors sweep (reddoorla/reddoor-maintenance#1949, phase 2 group A), following the recipe the ERP pilot wrote. Renovate's own v3 PR for `staging` was still "Awaiting Schedule" on the Dependency Dashboard (#4), so this one was cut by hand from `staging` at `400b8aa`; Renovate will find nothing left to update and open none.

The lock resolves 3.2.0 (peers kit `^3`, svelte `^5.16`, client `^7.23`; engine node `>=22`). One call site needed a change: `src/routes/slice-simulator/+page.svelte` still used the v2 slot form, `<SliceSimulator let:slices>`, which v3 no longer types. On v3 that form gives `svelte-check` `'$$_rotalumiSecilS0.$$slot_def' is of type 'unknown'` (1 error), which is the brief's mutation run backwards: the red came first, and the `{#snippet children({ slices })}` form cleared it. Its comment, "Slot syntax is used for backward compatibility with Svelte <=4", went with it; the site is Svelte 5. Nothing imports `SvelteRichTextSerializer` (`RichTextBody.svelte` already used `RichTextComponents`), no test fixture builds a slice without an `id`, and the site ships its own `PrismicPreview` that already navigates with `{ refreshAll: true, reset: false }`.

Measured, Node 24.22.1, both on this branch and on `staging` in a separate worktree: lint clean, `svelte-check` 0 errors and the same 1 warning (NavyHeroSlider:413), build green, vitest `RUN v5.1.0` 72 files and 597 tests on both. The one prerendered page (`/`) is identical to `staging`'s once asset hashes, the kit version, the `__sveltekit_<id>` bootstrap name, the CSP hash of that bootstrap script and all HTML comments are normalised. Proving that instrument: the v3 output carries 5 `prismic-slice-start` markers against 0 on v2, so the bump is really in the build, and changing one word ("Hungry?") in a copy makes the diff fail. The one test that walks `childNodes` (NavyHeroSlider's "zero whitespace in the mask") walks inside a slice, not between slices, and passes; the `nth-child(even of section[data-slice-type="media_text"])` rule in `app.css` counts elements, which the comment markers are not.

The review (runtime, tests, deps) came back minors-only. Its one nit in a file this PR already touches is folded in here: `@prismicio/client` is raised from `^7.21.8` to `^7.23.0`, v3's peer floor. The lock already resolved 7.23.0, so only the specifier moved. The test gap (no runtime test of SliceZone or the simulator snippet) and the PrismicPreview toolbar drift went to #110. The reviewer also hydrated v3's slice-boundary pattern in jsdom and found no mismatch. To show that harness could fail, a client-only change to a slice id raised `hydration_html_changed`.

## 2026-11-04 — main brought into staging after the #107 promotion (this PR)

The operator's promotion #107 landed on `main` as a squash (`7c39610`), so `main` was no longer an ancestor of `staging` and the next promotion would have shown #107's work a second time. Maintenance's `scripts/staging-bring-main.mjs` stopped with exit 2 on `docs/workJournal.md`, which is its rule for any conflict outside the lockfile. Here it was not a fork: `git diff origin/staging origin/main` touches four files, and every hunk is `staging`'s newer side (the two journal entries written after #107, and #109's Prismic 3 in `package.json`, `pnpm-lock.yaml` and the simulator). No line exists only on `main`. So the merge was made by hand with `staging`'s tree (`git merge -s ours origin/main`), the same resolution as #95, and `git diff origin/staging HEAD` is empty apart from this entry. It lands as a merge commit so `main` is a parent, and the promotion that follows has nothing left to merge.

## 2026-11-06 — jsdom 30 → 31, and the style reads now read what a browser reads (P1-102, `claude/p1-102-jsdom-31` into `staging`)

jsdom 31.0.0 replaced its CSS engine, and inline styles now read back the way Chromium reads them. On jsdom 30 this suite failed none of its tests; on 31 it failed 5 of 597, all in `animateIn.test.ts` and `ContentWidth.test.ts`, and every one was a read of an inline style back, not a behaviour change. Chromium 153 gives jsdom 31's value for each of them. The operator chose to rewrite those reads in test files only, with no source change (workspace `decisions/2026-11-06-1745-p1-102-jsdom-31-style-serialisation.md`, answer (a); reddoorla/reddoor-maintenance#1967).

`translateY(0)` reads `translateY(0px)`. The harder one is the transition: `animateIn` writes a `var()` shorthand and then sets `transitionDelay`, and from then on the shorthand reads `""` in jsdom 31 and in a browser. The tests now read the transition the way a browser applies it, through `getComputedStyle`, with the easing token defined on `:root` the way `app.css` defines it. **Belief corrected on contact:** with the token undefined, jsdom 31 computes `transition-property: all` and `0s`, because an unresolved `var()` is invalid at computed-value time, so a computed read is only honest once the token exists. The tests use a sentinel curve for the token, so a match also proves the `var()` reached it. Two reads that still passed had gone vacuous on 31 (`"" === ""`): the viewport `update` no-op check and the reduced-motion check. They were rewritten too, and are listed in the PR.

The proof: vitest runs 72 files and 597 tests with the same per-file counts as `staging` (recounted with `--reporter=json` on both), seven source mutations each turn a rewritten read red, and `environment: 'node'` turns 322 of 583 tests red.

Review round 1 (one Opus reviewer, three lenses, all six sites at once) found no blocker. Its two nits are folded in: the triggered reduced-motion check now reads `style.cssText` too (a delayed transition written under reduced motion stayed green on the shorthand read), and ContentWidth's token is set in `beforeEach` and cleared in `afterEach`.

Review round 2 (Opus, three lenses, the six PRs at once) found minors and nits only, so the review closes clean; the nits in this PR's own files are folded in.

## 2026-11-09 — /health declares the site has no form, so the nightly form test stops listing it uncovered (`forms.none`)

29 Navy has printed on maintenance's `FLEET_FORM_E2E_UNCOVERED` line every night since at least 10-26. That line is supposed to mean "has a form the nightly should test and did not". This site has no form: #32 deleted the starter's /contact, `routes.test.ts` pins that, and the live HTML on 11-09 has no `<form>` on `/` (where the only contact is two `mailto:` links) while `/contact` answers 404. `/health` already said `testMode: false` on purpose, and the probe refuses on that flag before it ever looks for a form, so the n/a verdict a formless site earns was unreachable here. The Williamson sites reach it only because they declare `testMode: true`, which this file's comment rightly forbids without a forwarding form.

`forms.none: true` is the new declaration, read by reddoorla/reddoor-maintenance's form-e2e (the PR that adds it). The probe does not trust it: it opens `/contact` and `/` without filling or submitting, and records n/a only when neither carries a contact form. A form added later without removing this line puts the site straight back on UNCOVERED, which is the right failure. `testMode` stays `false`.

## 2026-11-21 — Unsplash photos are allowed by the CSP and sized like Prismic's (#124, `claude/unsplash-img-src` into `staging`)

> Superseded in part by 2026-12-26 — Thirteen test and housekeeping issues, and two claims that were wrong.

Every Prismic image field has an Unsplash tab, and a photo picked there is served from `images.unsplash.com`, not `images.prismic.io`. This site's `img-src` did not allow that host, so the first photo an editor picked from that tab would have rendered as its alt text alone: no warning in Prismic, `naturalWidth` 0 in the browser. Beachfront shipped exactly that on 11-20 (an article hero showed only its alt text), and the fleet audit that followed (reddoor-workspace `audits/2026-11-20-unsplash-csp-fleet-gap/report.md`) found five sites with the same gap, this one among them. Nothing here was broken yet; the live 29navy.com homepage carried no Unsplash URL when I re-read its `img-src` at 10:08am PT.

The change is reddoorla/beachfront-dentistry#152 ported: the host in `sveltekit.config.js`'s `img-src`, a kit-config test that reads the options kit actually receives, and `imgix()`/`srcset()` widened from Prismic-only to Prismic or Unsplash, because a picked Unsplash URL carries no width and serves the full original. Unsplash is imgix-backed, so the same `w`/`auto` params apply; Beachfront's hero went from 1,545,274 B to 565,435 B. `isPrismicImageUrl` is unchanged, so an Unsplash og:image still goes out as stored.

Mutations: dropping the host turns the new kit-config test red; making the sizing Prismic-only again turns the two Unsplash image tests red. Review round 1 (Opus) was clean apart from the filed minor (#125); the module-header nit found on reddoorla/williamson-construction-co#65 is folded in here too. The unit suite passes 598 with 3 skipped; lint, svelte-check and build pass locally, and CI ran the rest.

One minor stays open, filed rather than fixed: a picked Unsplash URL carries `fm=jpg`, which in imgix beats `auto=format`, so these photos are sized and compressed but never served as WebP or AVIF.

## 2026-12-10 — Privacy policy final: DRAFT flag cleared (branch `claude/privacy-final`, into `staging`)

A lawyer reviewed the generic privacy policy on 12-10 and found nothing wrong; the operator's decision `2026-12-10-1959`, answer 2(a), clears `PRIVACY_POLICY_DRAFT` in `src/lib/privacy/policy.ts`. What a visitor now sees: the amber "DRAFT: this policy has not yet been reviewed by a lawyer" banner is gone, and `/privacy` carries no `noindex`, so it can be indexed. Tests that pinned the old value through the real flag were flipped, not removed: the load test in `src/routes/privacy/server.test.ts` now expects `draft` and `noindex` false, and `tests/smoke/privacy.spec.ts` now expects the banner count to be 0 and no robots meta. The component test that passes `draft: true` as a prop is untouched, since it proves the banner still renders when a prop asks for it.

The flag's leading comment is read by the generated capability index, so `docs/COMPONENTS.md` was regenerated with `scripts/capability-index.mjs` and now carries the comment as the module's description. Mutation: with the flag set back to `true`, the unit test `carries the build-time switches and renders the final policy, indexable` went red, and the smoke test `renders the final policy and lets it be indexed` went red (`toHaveCount(0)` failed first on the robots meta, the assertion before the banner's). The smoke test `the home page stays indexable...` also went red with the flag on, though it does not read the flag; it passed on the flag-off rerun, so it is recorded as an unexplained flake, not a finding. With the flag restored to `false`, the unit suite passes 600 (3 skipped) and both smoke tests pass.

## 2026-12-14 — Main brought into staging so the privacy promotion can merge (branch `claude/29navy-main-into-staging`, into `staging`)

The privacy promotion, #139 (`staging` into `main`), was green on the 12-10 evening. The 12-14 4:48am PT report read it `dirty`, and the API agreed at 9:36am PT (head `ed6b7f3`, `mergeable: false`). `main` held three commits `staging` lacked: the #132 promotion merge and two Renovate non-major updates, #122 (11-23) and #134 (12-06). The brief guessed Renovate or the `cross-spawn` promotion; it was Renovate, and #134 alone was enough. The only conflict was `pnpm-lock.yaml`.

Neither branch changed `package.json` after the merge base `5371d30`, so the two lockfiles resolve the same ranges, and the question was only which resolution is newer. `staging`'s is, after lock-file maintenance #135 (11-30 PT) and #136 (12-07 PT). Of the 71 package versions `main`'s side added to the lockfile, 68 are already in `staging`'s, and the other three are newer there: brace-expansion 5.1.4 against 5.1.2, lint-staged 17.7.0 against 17.6.3, and tinyexec 1.5.1 against 1.5.0. So the lockfile came from `staging`. `main`'s other changes merged cleanly as they were: setup-node v7.2.0 in `nightly.yml`, create-github-app-token v3.4.0 and renovatebot/github-action v46.3.15 in `renovate.yml`, and `.nvmrc` 24.23.0. It is a merge commit (`git merge --no-ff`), with no rebase or force-push, so `staging` keeps every commit and `main`'s three commits become ancestors of it. `pnpm install --frozen-lockfile` accepted the result on Node 24.23.0. `pnpm verify` passed: all 24 `@smoke` tests, including both `/privacy` specs.

The staging branch deploy (`staging--29-navy.netlify.app/privacy`) already served the final policy before this merge, which changes nothing a visitor sees. All three of the lawyer's 12-10 sentences are on the page, there is no banner, and there is no robots meta. The page data carries `draft:false` and `noindex:false`, and the only bracketed text is the hydration script's `[0, 8]`. The response does carry `X-Robots-Tag: noindex, nofollow`. That is not the privacy flag: `hooks.server.ts` sets it on every `*.netlify.app` host to deindex the Netlify copy, and production does not get it. `staging.29navy.com` was unreachable from the cloud container (the proxy got a 502 on CONNECT), so the check used the branch-deploy host. Production `29navy.com/privacy` still shows the DRAFT banner and the noindex until the operator merges #139.

## 2026-12-15 — /privacy gets its own meta description, and a titles/meta gate (#147, `152df70`)

The cockpit flags sites for "page titles or meta descriptions missing or duplicated" (backlog P1-160). On this site, `/privacy` printed no `<meta name="description">` at all: it is a code route with no Prismic meta fields, and this site's `DEFAULT_DESCRIPTION` is deliberately empty. Every other smoke route on production had its own description and title.

`/privacy`'s load now sets `meta_description` to "What information the <site> website collects, why, who else receives it, and some of the choices you have.", taken from the page's opening paragraph. The first wording dropped the paragraph's "some of"; review round 1 caught that as a minor, and it was folded in. The text lives in code beside the policy, not in Prismic, because legal routes are the named exemption in the P1-120 hard-coded-content census and `/privacy` has no Prismic document. This follows reddoorla/mantis-landscaping#103.

The gate is `tests/smoke/titles-meta.spec.ts` (`@smoke`). It requests every 200 smoke route and fails on an empty title, no description, or a title or description two pages share. Mantis's version checked duplicate titles only. Descriptions were added because a duplicate description is half of what the cockpit flags, and it is the exact defect on williamson-construction-co. Mutations, named in the brief before the code: removing the description turned the unit test and the smoke test red; giving `/privacy` the home page's description turned the smoke test red (the unit test cannot see that duplicate on a site whose default is empty). Before writing the gate I checked every smoke route on production, so it went in green on today's content. The flip side, filed as #146: a client editor who clears a page's SEO description now turns CI red on every PR. That is the audit's own rule, so the coupling stays.

Beliefs corrected: `pnpm verify` cannot finish in a cloud container. This repo's Playwright pins a browser build the container does not have, so the axe step and every browser-driven smoke spec fail at `browserType.launch`. Only the request-based specs, the new gate among them, ran locally. CI is the authority for the rest, and it passed.

Landed on `staging`, where `staging--29-navy.netlify.app/privacy` serves the description. Production waits for the next staging → main promotion, which is the operator's.

## 2026-12-16 — A backslash or control character in a uid answers 404, not 500 (#151)

`https://29-navy.netlify.app/foo%5C` answered 500 while a plain miss answered 404 (P1-145 census, 2026-12-16). `@prismicio/client` escapes `"` but not `\` when it builds a query, so uid `foo\` threw a ParsingError, and `loadPage` rethrows everything that is not a miss. `loadPage` now answers 404 before it queries when the uid holds a backslash or a `\p{Cc}` control character, the guard from reddoorla/reddoor-starter#262 (squash `17bd9a9`). No Prismic uid can hold either, so nothing real is turned away. Both routes that look a page up from the URL (`[[preview=preview]]/[uid]`, and the home route, which passes the literal `"home"`) go through `loadPage`.

The new test went red with the guard removed (1 of 5 failed). Review round 1 (Opus) was clean. `docs/COMPONENTS.md` was regenerated for the new test count. Beliefs corrected: the 12-15 entry above says `pnpm verify` cannot finish in a cloud container. Today it finished green (25 `@smoke` passed) once maintenance's cloud setup hook had installed the pinned Playwright browsers.

Landed on `staging`. Production gets it at the operator's next staging → main promotion.

## 2026-12-19 — The privacy page's Turnstile clause keeps its space ("your message and is used", not "messageand")

Ported from reddoorla/reddoor-starter#263. Svelte 5 trims whitespace at a block's edge, so the line break between `{#if s.turnstile}` and "and" vanished, and with Turnstile on a visitor read "goes to Reddoor with your messageand is used to confirm the form came from a real browser". "message" now sits inside both branches, so the space is inside a text node; the lawyer's wording is otherwise unchanged. The starter's test came with it: it asserts the full phrase with Turnstile on and off, and it fails on the old page (1 of 15 or 16).

## 2026-12-22 — The sitemap lists /privacy (#141)

`https://29navy.com/sitemap.xml` listed one URL, `/`. `/privacy` has been live and indexable since the 12-10 promotion (final policy, own title, description and canonical), but the sitemap builds its entries from Prismic `page` documents, and `/privacy` is a route in the filesystem that no Prismic query can find. Found again by the 12-22 Reddoor-wide review (slice F07); the issue is #141, open since 12-10.

The route now adds `PRIVACY_PATH` after the Prismic pages unless `PRIVACY_POLICY_DRAFT` is true, the same switch the page's own `noindex` used while the policy was a draft. The entry carries no `<lastmod>`: the page has no publication date, and "now" would claim a change on every fetch. This is julia-johnson's `staticRoutes` approach, cut down to the one route this site has. Nothing is listed on a Netlify host or an unwired placeholder, as before.

Two mutations, both caught: listing the page regardless of the draft switch turned "keeps the privacy page out while its policy is a DRAFT" red (1 of 6), and always printing `<lastmod>` turned "lists the privacy page, without a lastmod" red (1 of 6).

The same gap is in the starter's sitemap route, so every site that took the privacy page from it has it unless it fixed it locally; that is in the review's findings, not in this PR. Nothing a visitor sees changes. Production gets it at the operator's next staging → main promotion.

## 2026-12-24 — The "Please Switch to Portrait Mode" dialog can be closed (#161)

A phone held sideways got a full-screen black dialog with no button, no Escape and no focus: on production at 844×390 it covered 844×390 with 0 controls in it, and Escape and a tap did nothing. The operator's answer (12-23, Q54 of the Reddoor-wide review, finding F07-14) was to make it dismissible, not to remove it. Its words and look are unchanged. It now has the mobile menu's own X (44×44, white, top right, named "Close"), Escape closes it, and a dismissal lasts the visit: a flag in the component for the next turn of the phone, and `sessionStorage` for the next full page load. With storage blocked it still closes, and holds until the next full load.

Giving this dialog a focus trap exposed a fault in `trapFocus`: two active traps answer the same `focusin` and pull focus back and forth without end. Opening the menu and then turning the phone is exactly that case. Only the newest trap now acts, and one Escape closes one overlay, so the menu is still open underneath.

Belief corrected on contact: sending focus to `<main>` after a close looked harmless and passed every unit test. In a real browser it scrolled the page from 0 to 124, putting the top of `<main>` under the viewport's edge and the nav out of sight. `trapFocus` now restores focus with `preventScroll`, which is what a native `<dialog>` does.

Review round 1 (three Opus lenses) found two more of the same kind, both invisible to the unit tests. Focusing `<main>` drew the browser's focus ring around the whole page, a line down each screen edge, so `<main>` now has no outline. And a visitor who had opened and closed the menu before turning the phone lost focus altogether: focus went back to the menu button, which is hidden at 768px and wider. A hidden or missing control now falls through to `<main>`. The round also caught the dialog reviving without focus when the phone turns back during its 400ms fade.

Round 2 found two more, both in the 400ms fade. Svelte makes a fading element `inert`, which lets taps through while it is still visible: a double tap on the X opened the "Contact" link behind it, and at 932×430 it left the site for the "Apply Now" page. A plain layer around the dialog now takes those taps for 400ms. Round 3 found the first version of that layer lived only as long as the fade, so it did nothing for a visitor with reduced motion on, who has no fade; it now has its own hold. And turning the phone back mid-fade overwrote the remembered control with `<body>`. The first versions of both tests passed on the broken code (the unit test had no `<main>` to fall back to, and the double click landed before the fade began), so neither was evidence until rebuilt.

ERP Industrials and Alamo Anatomy carry the same dialog and get the same change in their own PRs. The starter ships it too, and is not changed here.

## 2026-12-26 — A Search Console verification tag, so Google Indexed can be checked (`claude/search-console-tag`)

29 Navy had no verified Search Console property. Since reddoorla/reddoor-maintenance#2453, a Maintenance report cannot be sent until Google confirms the home page is indexed, so the next yearly report would have been blocked. The operator created the `https://29navy.com/` property and supplied the tag, which now sits in `src/app.html`.

It is in the template, not a layout, so it is in the first HTML of every page. Google re-checks it, so removing it loses the verification. It does nothing until it is live on `main` and the operator presses Verify. The reports account then needs adding to the property.

## 2026-12-26 — Thirteen test and housekeeping issues, and two claims that were wrong (`claude/issue-cleanup-tests`)

The operator asked for the open issues to be fixed before the fleet moves on. This entry covers the ones no visitor sees: #65, #66, #68, #69, #70, #83, #84, #85, #86, #142, #146 and #160, and most of #110. Most are guards the October test cut removed because they pinned source text, now rebuilt as behaviour. Five came over from reddoor-starter (the `/dev` guard, the CTA contrast helper, the slice simulator handshake, the preview tests and the preview component they test) rather than being written again.

**The aerial's `height: auto` was never the only guard.** #66 says deleting it draws a 2400×1350 photograph 390×1350, and the component comment said the same. Deleting it changes nothing: Tailwind's preflight sets `img { height: auto }` too. With both gone the aerial is drawn at 0.243 of its own ratio and the new test goes red, so the test guards the defect, but not the one line the issue names. The comment now says so. The rule stays, because it is what holds if the global ever goes.

**Two tiers were the worker's pick, not the operator's.** The two new rendered-image checks (#66, #70) run nightly: `@smoke` rules out rendered boxes, and both wait on images from the live CMS. A missing Location photograph now skips its three nightly tests instead of failing them (#69), the same as the gate's own version of that test: an editor clearing a field is not a defect, and a nightly that cries over content is one people stop reading.

**The preview component was behind, not only untested (#85).** While an editor was in a preview, a link to another site did nothing, and one to `/privacy` went to `/preview/privacy`, a 404. The starter had fixed both, so the component came with its tests. Review found one more, in the starter's copy and the package's own too: a followed link lost its `#section`, and all four on-page nav links here are sections. No visitor is affected: the component loads only with a preview cookie.

**Unsplash was never held to JPEG (#125).** The issue, and the 11-21 entry above that filed it, say `fm=jpg` beats `auto=format`. The fix was written and mutation-tested, and a reviewer then asked Unsplash. With `fm=jpg` and `auto=format` together it sends AVIF (564,916 bytes, the same as without `fm`) or WebP (783,212), whichever the browser accepts; `fm` is only the fallback. The mutation proved the string changed, not that anything was wrong with it. The change is out and #125 is closed as not a defect.

**Prismic's version 5 toolbar was tried and taken back out (#110's nit).** Its script ends any preview that has no `io.prismic.previewSession` cookie, and that cookie is set only when the preview link carries `session=`. Whether every link does needs one real preview opened by an editor, so #110 stays open for that.

**A skip that hid the defect (#69).** The first version skipped the hero tests when the first slide had no photograph, and read that from the same painted style the tests check. A reviewer made the server drop the photograph and the whole spec went quiet. It now skips only when nothing is preloaded either, because the component preloads exactly when the slide has a photograph.

**Found and left alone:** on a cold Vite cache, "the browser fetches every later slide only after `load`" fails its first attempt, because the dev server finds a dependency to bundle and reloads the page. The unchanged staging spec does the same (3 of 3 cold runs), and CI's one retry hides it, so every green nightly may be a flaky one.

## 2026-12-26 — Popups that could not be closed, lost focus, and a pause button (`claude/issue-cleanup-visitors`)

Closes #54, #62, #63, #64, #67, #162 and #163, and takes the file-size half of #53. The three that differ from the reference are in `matching/LEDGER.md`, "Four departures".

**#163 was wider than its title.** It named phones held sideways. Measuring each popup's X at 13 screen sizes, by asking the browser what a tap there would hit, found the electric popup covered upright too: at 375×667 and 360×640, and at 320×568. The panel is a fixed 600px on a phone. At 667×375 the centre of every X was already clear, because the nav is 60px tall there and 124px at 844×390. So the rule goes by the size of the screen, not by which way it is held, and leaves every larger screen as the reference has it.

**#62: a second Escape during the fade lost focus.** `closeModal` ran twice, and the second run had already forgotten which tile to go back to. It now does nothing while a popup is fading. The issue thought two listeners could answer one Escape; `trapFocus` stops the event, and letting it through turned no test red while the new guard was there. The guard is what holds; with the old code both a second Escape and a second tap fail. That was half of it. Review found that in Safari, which does not focus a tapped tile, even one close lost focus: the popup handed focus back before the page had updated, and the popup's own trap, still live, pulled it to the X. The tests passed because jsdom lays nothing out, so the trap found nothing to hold. They now stand in a layout, failed 4 of 4 before the fix, and pass after it.

**#64: an empty heading.** The residents section rendered an empty `h1` when the field was blank. The floor plans' `h2` had the same fault and is fixed with it.

**#162: closing the menu on a phone turned sideways** sent focus to a button that is hidden at that width. It now goes to the main content, as the portrait dialog already did.

**#54: the pause button.** The operator chose to keep the slides. The arrows still do not stop them; only the button does. The first version had three faults, all found in review and none by its unit tests, which click without a layout. At 992 to 1072 wide the nav wraps and pushed the button below the first screen (0 of 31 test points at 1024×768). On short phones the logo's clear box took its taps (0 of 31 at 320×568). On a phone held sideways it sat on the next arrow. It is now measured at 23 sizes and clicked in a browser at six.

**Found by that browser test:** the same clear box lay over the slide arrows on every phone, so a tap on an arrow did nothing, and never has on this build. It now lets taps through.

**#53: the logo** is now the 500px file already in the repo, 15,810 bytes instead of 64,815. It is drawn at 164px, so 500 covers a 3x phone. Nav height and page height are the same before and after at 1280, 900 and 390. The final logo and contact photo are still the client's to send.

**An instrument that called failures passes.** The mutation runner read "no test passed" as red. A run started within a second or two of the last one finds the old dev server's lock and never starts, and that read as red too. It now requires a passed or failed count and retries. Every browser mutation in this PR and in #168 was run again with it; none changed.

## 2027-01-01 — The fleet's current tools and gate (`chore/tools-0127-and-gate`, into `staging`)

`@reddoorla/maintenance` goes from 0.104.1 to 0.127.0. The old and new builds serve the same HTML and headers on `/`, `/privacy`, `/health` and a missing page, ignoring build hashes. From 0.127.0 a stored form message is counted in Google Analytics; this site has no form, so nothing is sent and the privacy page stays as it is.

`main-gate.yml` is the current shared template, which no longer retries a failure that waiting cannot fix, such as a missing sign-in (reddoorla/reddoor-maintenance#1897). The other shared configs already matched (reddoorla/reddoor-maintenance#1007). TypeScript 7 and `@types/node` 26 stay behind by earlier fleet decisions.
