# iTwin mobile-sdk-core

Copyright © Bentley Systems, Incorporated. All rights reserved. See [LICENSE.md](./LICENSE.md) for license terms and full copyright notice.

## Warning

This is pre-release software and provided as-is.

## About this Repository

This repository contains the core npm modules for creating [iTwin.js](http://www.itwinjs.org) applications on mobile devices via [iTwin/mobile-sdk-ios](https://github.com/iTwin/mobile-sdk-ios) and [iTwin/mobile-sdk-android](https://github.com/iTwin/mobile-sdk-android). See [iTwin/mobile-ui-react](https://github.com/iTwin/mobile-ui-react) for React-specific mobile functionality and [iTwin/mobile-samples](https://github.com/iTwin/mobile-samples) for sample iOS and Android apps.

Please see [VERSIONS.md](./VERSIONS.md) for instructions on determining the proper version for npm
modules with an `@itwin/` prefix.

## Development

The repository is a monorepo managed by pnpm. Workspace has commands that are run for all packages:

```sh
pnpm install
pnpm build
pnpm test
pnpm lint
```

Scripts for individual packages can be ran using `--filter`, e.g.:

```sh
pnpm --filter @itwin/mobile-sdk-messaging test
```
