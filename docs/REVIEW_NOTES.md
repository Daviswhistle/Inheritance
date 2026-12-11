# Inheritance reviewer walkthrough

Inheritance is a World App Mini App for planning who receives your WLD and USDC. This submission is for South Korea and supports Korean and English.

[Open the app](https://inheritance.pages.dev/) · [Source repository](https://github.com/Daviswhistle/Inheritance) · [Contract and fee review](CONTRACT_REVIEW_PACKAGE.md)

## Walkthrough

1. **Home, Assets, Plan and Help.** Browse before signing in. Home shows the next action, Assets brings balances and withdrawals together, Plan manages the recipient and renewal period, and Help explains the rules and costs.
2. **Set up a plan.** Sign in through World App, enter WLD, USDC or both, choose one recipient, and set a renewal period from 1 to 365 days. Use a World App contact, username or wallet address.
3. **Review the deposit.** Check the amounts, recipient, period and fees before opening World App’s approval screen. A new deposit with both assets requests approval for each asset in turn. If the second approval is cancelled, the app preserves the first completed deposit and offers to resume the remaining one.
4. **Manage the plan.** Renew the deadline from Home. In Assets, add funds, withdraw funds or collect available income. If the app closes during a transaction, reopen it to check the original transaction before retrying.
5. **End inheritance.** Review what will return to your wallet. Approving a funded plan’s full exit withdraws the assets and removes the recipient in one transaction. The separate recipient-only option keeps the assets invested.

After the deadline, the designated recipient can request the assets. Payment becomes eligible seven days after the request. The owner can still renew and cancel the request until payment is executed. Where automation is enabled, it can pay only the designated recipient.

## Verification

- **Physical Android, November 9.** World App completed initial deposits, top-ups, renewal and full Morpho withdrawal for both WLD and USDC on the current factories. Both recipients were removed and the ended state was restored after restarting and signing in. [Transaction evidence](evidence/android-current-factories-2026-11-09.json)
- **iOS simulator.** All four native host tests passed on the production version, with simulated wallet approvals. [Release record](RELEASE.md)
- **Final checks, November 10.** Passed 476 contract tests, 25 World Chain fork tests, 12 transaction safety scenarios and 72 UI layouts. [Verification evidence](evidence/final-check-2026-11-10.json)

For test funds and reproduction steps, see the [test host instructions](../test-hosts/README.md). The [contract and fee package](CONTRACT_REVIEW_PACKAGE.md) lists deployed addresses, permissions and fee calculations.
