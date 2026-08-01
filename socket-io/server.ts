import express from "express" 
import type { Request, Response } from "express"; 
import http from "http"; 
import { Server } from "socket.io"; 
import type { Socket } from "socket.io"; 
import { fileURLToPath } from "url"; 
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url); 
const __dirname = dirname(__filename);

const app = express(); 
const server = http.createServer(app); 
const io = new Server(server);

app.get("/", (req: Request, res: Response) => { res.sendFile(join(__dirname, "index.html")); });

io.on("connection", (socket: Socket) => { 
    console.log("A user connected"); 
    socket.on("chat message", (data: { user: string; message: string }) => {
        // Re-broadcast to everyone
        io.emit("chat message", data);
    });
    socket.on("disconnect", () => { 
        console.log("A user disconnected"); 
    }); 
});

const PORT = 3000; 
server.listen(PORT, () => { console.log(`Server is running on http://localhost:${PORT}`); });