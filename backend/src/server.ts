import * as http from "http";
import { WebSocketServer } from "ws";

const server = http.createServer();

const wss = new WebSocketServer({ server });

wss.on("connection", (ws) => {
  console.log("Connected successfully!!!");
  ws.send("Welcome User");
  ws.on("message", (data) => {
    console.log("DATA: ", data.toString());
    ws.send(`Server got: ${data.toString()}`);
  });
  ws.on("close", () => {
    console.log("Client Disconnected");
  });
});

server.listen(8080, "0.0.0.0", () => {
  console.log("Server is running on port 8080");
});
