import * as HttpStatus from 'http-status-codes';
import HttpRequestError from 'common/exception/HttpRequestError';
import Text from 'common/text.js';
import config from '../../config';

// This is a more generic version of the fetchWithTimeout which has a default timeout,
// error handling if request is not OK as well as the ability to set the headers and methods
// manually.
// TODO, FIXME: this does *NOT* cancel the underlying fetch() if the timeout is triggered.
// https://stackoverflow.com/a/50101022 shows how the AbortController can do that,
// although that is still listed as experimental. Given that our server currently has the
// shorter timeout (2 min vs 5 min), this should have no impact on us at the moment.
export function fetchData(url, data, fetchTimeout) {
  let didTimeOut = false;
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => {
      didTimeOut = true;
      reject(new Error(Text.requestTimeout));
    }, fetchTimeout);
    fetch(url, data)
      .then(async response => {
        clearTimeout(timeout);
        if (!didTimeOut) {
          resolve(response);
        }
      })
      .catch(err => {
        if (didTimeOut) return;
        reject(err);
      });
  });
}

const fetchDataWithRefreshRetry = async (url, data, fetchTimeout) => {
  const firstTry = await fetchData(url, data, fetchTimeout);
  if (firstTry) {
    const { ok } = firstTry;
    if (ok) {
      return firstTry.text();
    }
    // Special case timeouts to have uniform timeout error language whether the timeout is
    // triggered client side or server-side
    if (
      firstTry.status === HttpStatus.REQUEST_TIMEOUT ||
      firstTry.status === HttpStatus.GATEWAY_TIMEOUT
    ) {
      throw new HttpRequestError(firstTry, Text.requestTimeout);
    }
    // HttpStatus.UNAUTHORIZED => 401 - don't retry on other types of errors, so e.g. if
    // a document is being analyzed and times out after minutes, we don't try twice.
    if (firstTry.status !== HttpStatus.UNAUTHORIZED) {
      throw new HttpRequestError(
        firstTry,
        firstTry.statusText || Text.genericServerError
      );
    }
  }

  // Unused return.
  // Either window.location.href causes a redirect, or we've thrown an exception
  return undefined;
};

export const makeRequest = async ({ method, url, request, timeout, token }) => {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  const data = { method, headers };
  if (!/^(GET|HEAD)$/i.test(method) && request !== undefined) {
    data.body = JSON.stringify(request);
  }
  return fetchDataWithRefreshRetry(url, data, timeout);
};


export function createRequestJSON(
  makeRequestFunction,
  method,
  pathPrefix,
  defaultTimeout
) {
  return async (url, request, timeout = defaultTimeout) => {
    const ret = await makeRequestFunction({
      method,
      url: `${pathPrefix}${url}`,
      request,
      timeout,
    });
    return JSON.parse(ret);
  };
}

export function createRequestText(
  makeRequestFunction,
  method,
  pathPrefix,
  defaultTimeout
) {
  return (url, request, timeout = defaultTimeout) =>
    makeRequestFunction({
      method,
      url: `${pathPrefix}${url}`,
      request,
      timeout,
    });
}
