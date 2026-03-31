import http from "http";
import { Server } from "socket.io";
import app from "./app.js";
import connectDB from "./config/db.js";
import routes from "./routes.js";

connectDB();

// Register API routes
app.use("/api", routes);

//  Create HTTP server
const server = http.createServer(app);

//  Attach Socket.IO
const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

// Make io accessible inside controllers
app.set("io", io);

// Socket connection event
io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  // Join user-specific room
  socket.on("join", (userId) => {
    socket.join(userId);
    console.log(`User ${userId} joined room`);
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

// Start server
server.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
