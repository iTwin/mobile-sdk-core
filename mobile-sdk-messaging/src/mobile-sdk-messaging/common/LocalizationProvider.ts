/*---------------------------------------------------------------------------------------------
* Copyright (c) Bentley Systems, Incorporated. All rights reserved.
* See LICENSE.md in the project root for license terms and full copyright notice.
*--------------------------------------------------------------------------------------------*/

/**
 * Provides localized strings for use in messaging errors.
 * @public
 * */
export interface LocalizationProvider {
  translate(key: string, options?: any): string;
}

/** @internal */
export let localizationProvider: LocalizationProvider | undefined;

/**
 * Sets the localization provider used to localize messaging errors.
 * @public */
export function setLocalizationProvider(provider: LocalizationProvider): void {
  localizationProvider = provider;
}
