# Inheritance · 상속

Inheritance is a World App Mini App for setting aside WLD or USDC for someone you choose. Set a renewal period, add assets, and renew the deadline from Home. If the deadline passes, your recipient can request the assets. The request has a seven-day waiting period, and renewing before payment cancels it.

상속은 WLD와 USDC를 예치하고, 기한을 갱신하며, 자산을 받을 사람을 정하는 World App 미니앱입니다. 기한이 지나면 지정한 사람이 자산을 요청할 수 있습니다. 요청 후 7일이 지나면 지급할 수 있으며, 실제 지급 전까지 내가 기한을 연장하면 요청이 취소됩니다.

[Live app](https://inheritance.pages.dev/) · [Reviewer walkthrough](docs/REVIEW_NOTES.md) · [Contracts and fees](docs/CONTRACT_REVIEW_PACKAGE.md) · [계약·수수료 안내](docs/CONTRACT_REVIEW_PACKAGE.ko.md)

New vaults use Re7 strategies on Morpho. The app shows the strategy fee before deposit. Inheritance charges 10% on eligible net gains, with a separate 10% fee on WLD rewards paid out from USDC vaults. The service fee excludes deposited principal. World App displays any network fee before approval. Investment losses can reduce the amount returned, and limited liquidity can delay withdrawals.

새 금고는 Morpho의 Re7 전략으로 자산을 운용합니다. 예치 전에 운용 수수료를 확인할 수 있습니다. 상속 서비스 수수료는 순이익의 10%이며, USDC 금고에서 받는 WLD 보상에는 별도로 10%가 적용됩니다. 예치 원금에는 서비스 수수료를 부과하지 않습니다. 네트워크 수수료는 World App 승인 화면에서 확인할 수 있습니다. 운용 손실로 돌려받는 금액이 줄거나 유동성 부족으로 출금이 지연될 수 있습니다.

## Development

```sh
npm ci
pnpm --dir app install --frozen-lockfile
cp app/.env.example app/.env
# Set the local factory, token and RPC values in app/.env
pnpm --dir app dev
```

- [App setup](app/README.md) and [test hosts](test-hosts/README.md)
- [Contracts](contracts/), [contract tests](test/) and [verification scripts](scripts/verify/README.md)
- [Deployments](DEPLOYMENTS.md), [security](SECURITY.md) and [operations](docs/OPERATIONS.md)
- [Terms](https://inheritance.pages.dev/terms.html), [vault terms](https://inheritance.pages.dev/yield-terms.html) and [privacy](https://inheritance.pages.dev/privacy.html)

[MIT license](LICENSE)
