// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Encryption extends APIResource {
  /**
   * Decrypt data
   *
   * @example
   * ```ts
   * const response = await client.v3.encryption.decrypt(
   *   'proxy',
   *   {
   *     data: {
   *       name: 'bar',
   *       email: 'bar',
   *       ssn: 'bar',
   *       dob: 'bar',
   *       address: 'bar',
   *     },
   *     'x-qanapi-fields': 'x-qanapi-fields',
   *   },
   * );
   * ```
   */
  decrypt(
    proxy: string,
    params: EncryptionDecryptParams,
    options?: RequestOptions,
  ): APIPromise<EncryptionDecryptResponse> {
    const { data, 'x-qanapi-fields': xQanapiFields } = params;
    return this._client.post(path`/v3/encryption/${proxy}/decrypt`, {
      body: data,
      ...options,
      headers: buildHeaders([{ 'x-qanapi-fields': xQanapiFields }, options?.headers]),
    });
  }

  /**
   * Encrypt data
   *
   * @example
   * ```ts
   * const response = await client.v3.encryption.encrypt(
   *   'proxy',
   *   {
   *     data: {
   *       name: 'bar',
   *       email: 'bar',
   *       ssn: 'bar',
   *       dob: 'bar',
   *       address: 'bar',
   *     },
   *     'x-qanapi-fields': 'x-qanapi-fields',
   *   },
   * );
   * ```
   */
  encrypt(
    proxy: string,
    params: EncryptionEncryptParams,
    options?: RequestOptions,
  ): APIPromise<EncryptionEncryptResponse> {
    const {
      data,
      'x-qanapi-fields': xQanapiFields,
      'x-qanapi-classification': xQanapiClassification,
      'x-qanapi-destination': xQanapiDestination,
    } = params;
    return this._client.post(path`/v3/encryption/${proxy}/encrypt`, {
      body: data,
      ...options,
      headers: buildHeaders([
        {
          'x-qanapi-fields': xQanapiFields,
          ...(xQanapiClassification != null ?
            { 'x-qanapi-classification': xQanapiClassification }
          : undefined),
          ...(xQanapiDestination != null ? { 'x-qanapi-destination': xQanapiDestination } : undefined),
        },
        options?.headers,
      ]),
    });
  }

  /**
   * Decrypts up to 100 strings with the source encryption configuration and encrypts
   * them again with the target encryption configuration. Each string keeps the
   * classification it was encrypted with, and the caller must have access to that
   * classification. A string that fails does not stop the others: it is returned as
   * null in "data" and reported in "errors" by its index in the request. The
   * x-qanapi-classification and x-qanapi-destination headers are not used by this
   * endpoint.
   *
   * @example
   * ```ts
   * const response = await client.v3.encryption.swaping(
   *   'targetProxy',
   *   {
   *     proxy: 'proxy',
   *     data: [
   *       'qanapi:MQ:MDFreWVwc2hkMjE2d2N2dHlyZ3NtbXR0M2M:Un9XLlZVXEhQVK/+MiOAiw:$',
   *       'qanapi:MQ:MDFreWVwc2hkOTUwMTkwejUya3I5eHM4OGI:F9ArUSbZ9qrfjX7zN+Fk/Q:$',
   *       'qanapi:not-a-valid-encrypted-string',
   *     ],
   *   },
   * );
   * ```
   */
  swaping(
    targetProxy: string,
    params: EncryptionSwapingParams,
    options?: RequestOptions,
  ): APIPromise<EncryptionSwapingResponse> {
    const { proxy, ...body } = params;
    return this._client.post(path`/v3/encryption/${proxy}/swap/${targetProxy}`, { body, ...options });
  }
}

export type EncryptionDecryptResponse = { [key: string]: unknown };

export type EncryptionEncryptResponse = { [key: string]: unknown };

export interface EncryptionSwapingResponse {
  /**
   * The swapped strings in the same order as the request. A failed string is null.
   */
  data: Array<string | null>;

  /**
   * One entry for each string that failed. Empty when every string was swapped.
   */
  errors: Array<EncryptionSwapingResponse.Error>;
}

export namespace EncryptionSwapingResponse {
  export interface Error {
    /**
     * The position of the failed string in the request's data array.
     */
    index: number;

    message: string;
  }
}

export interface EncryptionDecryptParams {
  /**
   * Body param: A JSON object to decrypt fields on. A maximum depth of 32 is
   * allowed.
   */
  data: { [key: string]: unknown };

  /**
   * Header param: Comma separated list of fields to encrypt. You can use dot
   * notation to access nested fields.
   */
  'x-qanapi-fields': string;
}

export interface EncryptionEncryptParams {
  /**
   * Body param: A JSON object to encrypt fields on. A maximum depth of 32 is
   * allowed.
   */
  data: { [key: string]: unknown };

  /**
   * Header param: Comma separated list of fields to encrypt. You can use dot
   * notation to access nested fields.
   */
  'x-qanapi-fields': string;

  /**
   * Header param: The classification ID or slug to assign to the encrypted data.
   */
  'x-qanapi-classification'?: string;

  /**
   * Header param: A URL to forward the encrypted data to. All non-qanapi headers
   * will be forwarded to the destination.
   */
  'x-qanapi-destination'?: string;
}

export interface EncryptionSwapingParams {
  /**
   * Path param: The proxy slug of the encryption configuration the strings were
   * encrypted with.
   */
  proxy: string;

  /**
   * Body param: The encrypted strings to swap, in any order.
   */
  data: Array<string>;
}

export declare namespace Encryption {
  export {
    type EncryptionDecryptResponse as EncryptionDecryptResponse,
    type EncryptionEncryptResponse as EncryptionEncryptResponse,
    type EncryptionSwapingResponse as EncryptionSwapingResponse,
    type EncryptionDecryptParams as EncryptionDecryptParams,
    type EncryptionEncryptParams as EncryptionEncryptParams,
    type EncryptionSwapingParams as EncryptionSwapingParams,
  };
}
