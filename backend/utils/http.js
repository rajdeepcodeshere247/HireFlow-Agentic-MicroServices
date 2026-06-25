async function safeFetchJson(url, options = {}) {
  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      return null;
    }
    return await response.json();
  } catch (_err) {
    return null;
  }
}

module.exports = { safeFetchJson };
