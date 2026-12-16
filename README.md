# Kayef Automation (Web)

Playwright + TypeScript UI regression suite for the Kayef dashboard.
Scope of stage 1: integrated UI flows through the real UI (no API mocking).

## Setup
1. Install Node.js LTS and Git.
2. `npm install`
3. `npx playwright install chromium`
4. Copy `.env.example` to `.env` and fill in `BASE_URL`, `ADMIN_USER`, `ADMIN_PASS` (dev environment only).

## Run
| Command | What it does |
|---|---|
| `npm test` | all tests |
| `npm run test:smoke` | tests tagged `@smoke` |
| `npm run test:regression` | tests tagged `@regression` |
| `npm run test:ui` | interactive UI mode (best for debugging) |
| `npm run report` | open the last HTML report |

## Structure
- `tests/` one folder per module; `auth.setup.ts` logs in once and saves the session
- `pages/` Page Objects (all locators live here, never in tests)
- `utils/` helpers, `fixtures/` custom fixtures, `test-data/` data files

## Stories covered so far
| Jira | Story | Tests |
|---|---|---|
| KF-2983 | Mark Instant Claim Offer as Eligible for Lucky Wheel | `tests/offers/offer-lucky-wheel-eligibility.spec.ts` (5) |
| KF-2938 | Offer Home Page Visibility Configuration | `tests/offers/offer-home-page-visibility.spec.ts` (6, two marked `test.fail` until confirmed with the analyst) |
| KF-2793 | Configure Offers Limitations per Provider | `tests/providers/provider-offer-limitations.spec.ts` (9) |
| KF-3021 | Feature Set Reach Level for Unverified Places | `tests/places/place-reach-level.spec.ts` (7) |

These cover what the form shows, hides and validates. They do not save any record, so they leave no data on the environment.
A `test.fail` test passes while the app behaves differently from the story. When the app (or the story) is fixed, that test starts failing: remove the `test.fail` line then.

## Rules
- Test title format: `TC-<MODULE>-<NN> | <what is verified> @tag` (replace with the Jira key, e.g. `KF-1234`, when linked).
- No fixed waits (`waitForTimeout`). Use web-first assertions.
- Every test is independent and creates or cleans its own data.
- Credentials only in `.env` (local) or GitHub secrets (CI). Never commit them.
- Work on a branch, open a pull request, get a review.

## Notes about the Kayef dashboard
- The app uses hash routing: URLs look like `/#/sign-in`, `/#/providers/list`.
- Admin users land on `/#/providers/list`, other roles on `/#/places/list`.
- The sign-in form has no `data-testid` yet; locators use the input `name` attributes and `#kt_sign_in_submit`.
  Ask the developers to add `data-testid` on the key elements of each page.
