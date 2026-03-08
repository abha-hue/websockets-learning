import { WebSocketServer, WebSocket } from "ws";

const wss = new WebSocketServer({ port: 8080 });

`4 types of ready state
0 : connecting
1 : open
2 : closing
3 : closed
`


wss.on("connection", (socket, req) => {
    console.log("Client connected");
    console.log(req);
    socket.on("message", (message) => {
        const newmessage = message.toString();
        console.log(`Received: ${newmessage}`);

        wss.clients.forEach((client) => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(newmessage);
            }
        })
    });

    socket.on("error", (error) => {
        console.log("Error: ", error);
    })

    socket.on("close", () => {
        console.log("Client disconnected");
    });
});