import { io } from "socket.io-client";

// Server WebSocket endpoint
const SOCKET_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:3001";

// Create and export socket client instance (disabled autoConnect to control connection lifecycle)
export const socket = io(SOCKET_URL, {
  autoConnect: false
});
