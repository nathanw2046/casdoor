# CD-002: XLSX header compatibility and blank import preview

Baseline: `8c865f62f5ce7c11969aa66c5fa664e2339ff71c`, user fork `master`.
Issue: https://github.com/nathanw2046/casdoor/issues/1
Notion record: https://app.notion.com/p/4286cb1758e5815e8e68e5179674fb3f

## Problem and change

The actual Demo groups.xlsx contains 22 valid rows with plain owner/name/display_name
headers. XlsxImport looked up translated template keys such as `Organization#owner`,
so every preview cell was blank. Native group parsing does not strip template `#`
prefixes. There is no native setting that aligns this React preview with plain headers.

- Modified `web/src/components/crud/XlsxImport.tsx`: previews use canonical field
  keys; templates use plain field names; a legacy translated#field workbook has
  only its header cells normalized before submission. Original plain-header files
  are submitted unchanged. Upload still requires the operator's confirmation.
- Added `web/src/components/crud/xlsx-import.ts`: shared header parsing, matching
  case/underscore-insensitive server rules, duplicate/empty field and empty/no-known-
  field validation. Other columns, JSON references, names and cell values retained.
- Added `web/tests/xlsx-import.test.ts`: native Node test regression fixtures and
  checks against real 22-group/290-user files when DEMO_DIRECTORY is supplied.
- Added `web/tests/verify-xlsx-preview.cjs`: local deployment browser regression
  helper; uses existing private credentials without logging them, previews both
  files and cancels, asserting no upload requests. Local paths/runtime dependencies
  are explicit. Chromium trust exception is pinned to this development server's
  public-key fingerprint, not a global certificate bypass or product setting.
- Added this fix record. No deleted source files, Go backend change, new production
  dependency, permission change or data migration. yarn.lock remains unchanged.

## Checks and deployment

Installed web dependencies from the existing yarn.lock using a temporary build
container with the same pinned Node image as the current MT frontend:
`node@sha256:873f586f3794f52281bd039bf02c048a0be08fde619338f9941bad1eb6b34530`.
No model service was invoked or changed.

From web/ inside that build environment:

```sh
DEMO_DIRECTORY=/demo node --experimental-strip-types --test tests/xlsx-import.test.ts
./node_modules/.bin/eslint src/components/crud/XlsxImport.tsx src/components/crud/xlsx-import.ts
./node_modules/.bin/tsc --noEmit
yarn build
```

All 5 regression tests passed (including actual frozen Demo files), changed-source
ESLint passed, full frontend typecheck and Vite build passed. Existing peer-dependency
warnings and the existing locale dynamic/static import build warning remain.
The writer roundtrip confirms legacy headers become plain server fields while
all data values and JSON strings are retained. It is not a real backend import test.

The built frontend was deployed to the existing CD runtime `web/build` without
changing/restarting the Go binary. New assets were copied before atomically replacing
index.html; old hashed assets remain so already-open tabs do not lose chunks.
Original runtime build backed up at:
`/home/alex/projects/metactic-ai/.local/frontend-backups/cd-xlsx-20261130T060101Z/build`.
Deployed index SHA256:
`4732b3d65fe6df882fb2c4c199c2100cdafcfb93fd26e8164918107c972966c7`.

Real headless browser verification against the deployed HTTPS CD instance passed:
22 group rows and 290 user rows, owners, original English display names visible;
cancel closes the preview and zero `/api/upload-*` requests occurred. Screenshots
are local validation artifacts, not proof of backend import. A first cancellation
assertion ran before the dialog's close animation ended; waiting for hidden state
corrected the verification timing. No product change was needed for cancellation.

The operator must refresh the page (Ctrl+F5), select groups.xlsx again, inspect
the now-visible data, and confirm upload themselves. No Demo objects were imported
by this verification. Native direct API calls with translated#field files are not
changed by this frontend fix; clients must send plain fields or implement their own
normalization. Do not claim all raw backend template compatibility is fixed.

## Upgrade and rollback

On upgrade, inspect the upstream shared XlsxImport and native upload parser. If
upstream now implements equivalent field matching/normalization, replace this
adapter deliberately and rerun raw/legacy/duplicate, real-file and browser tests.
Check user, group, role and permission consumers of the shared component. A clean
merge alone is not compatibility proof. Rebuild frontend and preserve immutable
asset rollout order.

To roll back this local deployment, restore the saved build's index.html atomically
after making sure its referenced asset hashes remain present (this deployment
retained them). If restoring the whole build, stage the backup in a separate sibling
directory before swapping. No database recovery or Go rebuild is required. Revert
the corresponding source commit and rebuild for a permanent rollback.
