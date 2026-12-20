export const getAuthHeaders = (token) => ({
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  