// Search users
const searchUsers = useCallback(async (query) => {
  if (!query.trim()) {
    setSearchResults([]);
    return;
  }

  try {
    const response = await userAPI.searchUsers(query);
    // The response structure is { success: true, count: 2, data: [...] }
    setSearchResults(response.data.data || []);
  } catch (err) {
    console.error('Error searching users:', err);
    setSearchResults([]);
  }
}, []);