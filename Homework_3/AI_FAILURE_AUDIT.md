# AI Failure Audit - Homework 3

Tai lieu nay ghi lai cac loi va discrepancy thuc te da xay ra trong session nay. Khong co loi gia dinh nao duoc them vao.

## 1. Playwright khong co Chromium binary

**Mo ta loi (Bug / Failure):** `tests/e2e/tracker.spec.ts` khong the khoi dong browser. Playwright bao loi executable thieu tai `C:\Users\ADMIN\AppData\Local\ms-playwright\chromium_headless_shell-1260\chrome-headless-shell.exe`.

**Cach phat hien (Detection Method):** Chay `npm.cmd run test:e2e`; ca hai E2E test fail truoc khi chay assertion voi `browserType.launch: Executable doesn't exist`.

**Nguyen nhan goc (Root Cause):** Package Playwright da duoc cai nhung browser binaries chua duoc tai ve tren may local.

**Prompt gay ra loi & Cach khac phuc (Triggering Prompt & Remediation):** Prompt yeu cau chay headless Playwright E2E va CI co buoc `npx playwright install --with-deps`. Da chay `npx.cmd playwright install chromium`, sau do rerun va 2/2 E2E pass. Test/CI remediation commit: `12f5e49`.

## 2. Fixture losing streak khong khop voi E2E expectation

**Mo ta loi (Bug / Failure):** Trong `Homework_3/src/App.tsx`, match fixture ban dau ket thuc bang chuoi `D, L`, nen `calculateConsecutiveLosses()` dung va render `1-match losing streak`, trong khi E2E dang expect `3-match losing streak`.

**Cach phat hien (Detection Method):** Playwright report `getByRole('heading', { name: /3-match losing streak/i })` khong tim thay element; accessibility snapshot cho thay heading `Man Dan FC is on a 1-match losing streak`.

**Nguyen nhan goc (Root Cause):** AI viet fixture va expectation khong cung mot model du lieu: intended current crisis la 3 losses nhung lich su fixture van co draw o mot trong ba tran cuoi.

**Prompt gay ra loi & Cach khac phuc (Triggering Prompt & Remediation):** Prompt yeu cau dashboard live co consecutive losing-streak counter va E2E assert streak. Da sua fixture thanh lich su ket thuc bang 3 tran thua lien tiep, giu nguyen pure function. Remediation commit: `8d1d237`.

## 3. E2E locator tim sai accessible text cua delta

**Mo ta loi (Bug / Failure):** `Homework_3/tests/e2e/tracker.spec.ts` ban dau dung `getByText('6', { exact: true })`, nhung UI render accessible text la `6 pts`.

**Cach phat hien (Detection Method):** Playwright fail voi `expect(locator).toBeVisible()` va locator `getByText('6', { exact: true })`. Accessibility snapshot cho thay `strong: 6 pts`.

**Nguyen nhan goc (Root Cause):** AI viet assertion theo numeric token thay vi text ma nguoi dung thuc su nhin thay trong delta strip.

**Prompt gay ra loi & Cach khac phuc (Triggering Prompt & Remediation):** Prompt yeu cau E2E assert 2nd-from-bottom standings delta. Da doi locator thanh `getByText('6 pts', { exact: true })`, sau do ca hai E2E pass. Remediation commit: `12f5e49`.

## 4. Strict TypeScript test helper suy dien sai kieu ID

**Mo ta loi (Bug / Failure):** Trong `Homework_3/tests/streak.test.ts`, helper ban dau la `const match = (result: Match['result'], id = result)`. TypeScript suy dien `id` la `MatchResult`, lam cac case truyen ID string (`'1'`, `'2'`) fail.

**Cach phat hien (Detection Method):** `npm.cmd run typecheck` bao `TS2345: Argument of type '"1"' is not assignable to parameter of type 'MatchResult | undefined'` tai regression test.

**Nguyen nhan goc (Root Cause):** AI uu tien default parameter ngan gon va bo qua viec annotation ID doc lap voi match result.

**Prompt gay ra loi & Cach khac phuc (Triggering Prompt & Remediation):** Prompt bat buoc strict TypeScript va test edge cases. Da doi helper thanh `id?: string` va fallback `id ?? result`. Remediation commit: `12f5e49`.

## 5. Observability ban dau gui metric LCP gia

**Mo ta loi (Bug / Failure):** `Homework_3/src/App.tsx` ban dau goi `trackCoreWebVitals({ name: 'LCP', value: 0 })` trong render, day la placeholder khong phai metric thuc va co the lap lai trong StrictMode.

**Cach phat hien (Detection Method):** Review code observability sau khi build pass; placeholder call khong co nguon metric va nam trong component render.

**Nguyen nhan goc (Root Cause):** AI tao nhanh code contract Sentry nhung chua noi no voi callback cua Web Vitals.

**Prompt gay ra loi & Cach khac phuc (Triggering Prompt & Remediation):** Prompt yeu cau tracking LCP, INP, CLS va Sentry RUM. Da them package `web-vitals`, dang ky `onLCP`, `onINP`, `onCLS`, va gui CLS voi unit `none`, metric thoi gian voi `millisecond`. Remediation commit: `8d1d237`.

## Final verification

- `npm.cmd run typecheck` - passed.
- `npm.cmd run lint` - passed.
- `npm.cmd run test` - passed: 7 tests.
- `npm.cmd run build` - passed.
- `npm.cmd run test:e2e` - passed: 2 tests.
- `.env.example` chi co `VITE_SENTRY_DSN=` placeholder; khong co DSN that trong source.
- CI workflow chay tren push/pull_request va dat working directory vao `Homework_3`.
