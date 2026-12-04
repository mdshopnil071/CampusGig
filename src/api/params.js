/**
 * Drop empty values (undefined, null, blank strings) so the API only receives
 * filters the user actually set. Strings are trimmed.
 * @param {Record<string, unknown>} params
 * @returns {Record<string, unknown>}
 */
export const cleanParams = (params = {}) =>
  Object.fromEntries(
    Object.entries(params)
      .map(([key, value]) => [key, typeof value === 'string' ? value.trim() : value])
      .filter(([, value]) => value !== undefined && value !== null && value !== '')
  );
