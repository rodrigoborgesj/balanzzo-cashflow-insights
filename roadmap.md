# Annual cash flow

- [x] Add an annual view with reconciled months in columns and preserved centers, subgroups, and categories.
- [x] Verify annual totals, hierarchy, category filters and CSV export with five calculation tests and desktop/mobile browser fixtures; keep monthly rendering separate and unchanged.
- [ ] Verify the annual flow with a real signed-in account (blocked by external unmanaged authentication).

# Checkout audit — active

- [x] Trace inactive sales: public catalog RPC returned permission denied, so four placeholder plans had disabled purchase buttons; verified on the published site.
- [x] Restore public read-only active-plan access with security-invoker RPC and RLS; confirmed all four published purchase buttons enabled and leading to login.
- [x] Remove inert fallback plans, add catalog retry states, and preserve the selected plan through the login return URL.
- [x] Confirm all five recurring provider plans match stored prices/intervals, run five payment-rule tests and five frontend/parser tests.
- [ ] Configure provider payment notifications and the matching signing secret (blocked by Pagar.me dashboard access; zero hooks and no PAGARME_WEBHOOK_SECRET configured).
- [ ] Verify authenticated payment-link creation, an actual card payment and read-back of activated access (blocked by external unmanaged authentication and absent provider notifications; no charge was made).

# Savings goals

- [x] Recalculate remaining monthly installments after actual contributions, including extra deposits and deletions.
- [x] Test extra deposits, repeated deposits in one month, and completed targets (15 tests passed).
- [x] Store initial saved amount and calculate the monthly remainder.
- [x] Add the field and include initial savings in progress and totals.
- [x] Run calculation tests and verify the database calculation definition.
- [ ] Verify authenticated creation through the UI (blocked by external unmanaged authentication).
# Banco do Brasil statement

- [x] Read the Banco do Brasil statement using Lançamento for description and Valor for amount, identifying rows by date, time and document number.
- [x] Leave out BB Rende Fácil movements and every "Saldo" line (Saldo Anterior, Saldo do dia) so the balance is not duplicated.
- [x] Use Detalhes as the description, infer Pix/credit/debit/boleto from Lançamento, persist the payment method and display it in reconciliation.
- [x] Validate the parser with four tests and the real statement: 402 transactions, including 342 Pix, 32 debit-card entries and 24 boletos.
- [ ] Verify the filtered import through the reconciliation screen with a real account.
