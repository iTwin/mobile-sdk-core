# iTwin mobile-sdk-core

Copyright © Bentley Systems, Incorporated. All rights reserved. See [LICENSE.md](./LICENSE.md) for license terms and full copyright notice.

## Warning

This is pre-release software and provided as-is.

## Description

The **@itwin/mobile-sdk-core** package provides JS integration for [iTwin/mobile-sdk-ios](https://github.com/iTwin/mobile-sdk-ios) and [iTwin/mobile-sdk-android](https://github.com/iTwin/mobile-sdk-android) which aid in creating [iTwin.js](http://www.itwinjs.org) applications on mobile devices.

## Frontend messaging

`Messenger` exchanges queries and responses with the native Android/iOS SDK using authenticated
document sessions. Query data is snapshotted when submitted; startup queries wait for the
document handshake. Query failures, document
teardown, and session replacement reject pending Promises.
Query names must be non-empty strings; invalid names reject immediately.

Only the configured main frame is authorized. This does not
isolate trusted-origin scripts from each other or protect against trusted-origin XSS.

Run `pnpm test` for the focused Android/iOS frontend transport contract tests (including the build) and `pnpm lint` for the package lint gate.
