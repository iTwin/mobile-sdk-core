/*---------------------------------------------------------------------------------------------
* Copyright (c) Bentley Systems, Incorporated. All rights reserved.
* See LICENSE.md in the project root for license terms and full copyright notice.
*--------------------------------------------------------------------------------------------*/
import { localizationProvider } from "./LocalizationProvider";

/**
 * Error subclass that is used when native code sends a query that does not have a handler.
 * @public
 */
export class MessageNotImplementedError extends Error {
  constructor(messageName?: string) {
    if (localizationProvider !== undefined) {
      const name = messageName ?? localizationProvider.translate("messenger.unknown");
      super(localizationProvider.translate("messenger.query-not-handled-error", { name }));
    } else {
      const name = messageName ?? "<Unknown>";
      super(`No handler for "${name}" query.`);
    }
  }
}
