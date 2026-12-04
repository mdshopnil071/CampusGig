/**
 * Human-readable message from an API error. FastAPI returns either
 * `{ detail: "text" }` or, for validation errors, `{ detail: [{ loc, msg }] }`.
 * @param {unknown} err
 * @param {string} fallback
 * @returns {string}
 */
export const getErrorMessage = (err, fallback = 'Something went wrong. Please try again.') => {
  const response = err?.response;
  if (!response) {
    return 'Cannot reach the server. Check your connection and try again.';
  }

  const detail = response.data?.detail;
  if (typeof detail === 'string' && detail.trim()) {
    return detail;
  }
  if (Array.isArray(detail) && detail.length > 0) {
    return detail
      .map((item) => {
        const field = Array.isArray(item?.loc) ? item.loc[item.loc.length - 1] : '';
        const label = typeof field === 'string' && field !== 'body' ? `${field.replace(/_/g, ' ')}: ` : '';
        return `${label}${item?.msg || 'Invalid value'}`;
      })
      .join('; ');
  }
  return fallback;
};
