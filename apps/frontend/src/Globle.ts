// Get IP_ADDRESS from environment variables or default to localhost for development
export const IP_ADDRESS = import.meta.env.VITE_IP_ADDRESS || window.location.hostname || "localhost";