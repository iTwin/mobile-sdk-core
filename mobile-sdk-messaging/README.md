# iTwin mobile-sdk-messaging

Copyright © Bentley Systems, Incorporated. All rights reserved. See [LICENSE.md](./LICENSE.md) for license terms and full copyright notice.

## Warning

This is pre-release software and provided as-is.

## Description

The **@itwin/mobile-sdk-messaging** package enables communication between JavaScript and native UI layer using asynchronous queries. For native UI side, the mobile application should set up messaging using [iTwin/mobile-sdk-ios](https://github.com/iTwin/mobile-sdk-ios) or [iTwin/mobile-sdk-android](https://github.com/iTwin/mobile-sdk-android).

The backend entry point requires the optional peer dependencies `@itwin/core-bentley` and `@itwin/core-mobile`.

## Frontend messaging

`Messenger` exchanges queries and responses with the native Android/iOS SDK using authenticated
document sessions. Query data is snapshotted when submitted; startup queries wait for the
document handshake. Query failures, document
teardown, and session replacement reject pending Promises.
Query names must be non-empty strings; invalid names reject immediately.

Only the configured main frame is authorized. This does not
isolate trusted-origin scripts from each other or protect against trusted-origin XSS.

Run `pnpm test` for the Android/iOS frontend transport contract (including the build), and `pnpm lint` for the lint gate.
