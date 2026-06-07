const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001/api";

// Fetch match history logs from Express server
export const fetchMatchHistory = async () => {
  try {
    const response = await fetch(`${API_URL}/matches`);
    if (!response.ok) {
      throw new Error(`HTTP Error Status: ${response.status}`);
    }
    return await response.json();
  } catch (err) {
    console.error("API call failed (fetchMatchHistory):", err.message);
    return [];
  }
};
