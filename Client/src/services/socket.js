import { io } from "socket.io-client";

export const socket = io("https://student-management-system-oekw.onrender.com", {
  withCredentials: true,
});
export default socket;  

