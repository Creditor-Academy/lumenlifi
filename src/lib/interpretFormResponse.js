export const FORM_SEND_ERROR_MESSAGE =
  'We could not send your details. Please try again, or email rupali@lifilumen.com.';

export const FORM_NETWORK_ERROR_MESSAGE =
  'Failed to submit your request. Please check your connection and try again.';

/**
 * Decide whether a contact-form POST succeeded.
 * Success requires a JSON body with ok === true.
 * A non-OK HTTP response or a body that is not JSON is a send failure.
 * A thrown fetch (network failure) keeps the connection-error message.
 *
 * @param {Promise<{ ok?: boolean, json?: () => Promise<unknown> }> | { ok?: boolean, json?: () => Promise<unknown> }} res
 * @returns {Promise<{ status: 'success' } | { status: 'error', message: string, reason: string }>}
 */
export async function interpretFormResponse(res) {
  try {
    const response = await res;
    if (!response || typeof response.json !== 'function' || response.ok === false) {
      return { status: 'error', message: FORM_SEND_ERROR_MESSAGE, reason: 'rejected' };
    }

    let data;
    try {
      data = await response.json();
    } catch {
      return { status: 'error', message: FORM_SEND_ERROR_MESSAGE, reason: 'invalid' };
    }

    if (data && data.ok === true) {
      return { status: 'success' };
    }

    return { status: 'error', message: FORM_SEND_ERROR_MESSAGE, reason: 'rejected' };
  } catch {
    return { status: 'error', message: FORM_NETWORK_ERROR_MESSAGE, reason: 'network' };
  }
}
