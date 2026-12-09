import {io} from "socket.io-client"; 

// Connect React to backend 
const socket =io("import.meta.env.VITE_URL",{
    withCredentials:true, 
    autoConnect:false // Should connect automatically when reconnected ... 
}) 

export default socket;  

