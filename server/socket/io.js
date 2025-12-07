import { RoomManager } from "../game/roomManager.js";

const roomManager = new RoomManager();

export function registerSocketHandlers(io) {
  io.on("connection", (socket) => {
    console.log("Connected:", socket.id);

    socket.on("JOIN_ROOM", ({ roomId, playerName }) => {
      roomManager.joinRoom(io, socket, roomId, playerName);
    });

    socket.on("LEAVE_ROOM", ({ roomId }) => {
      roomManager.leaveRoom(io, socket, roomId);
    });



    socket.on("START_GAME", ({ roomId }) => {
    const room = global.rooms[roomId];
    if (!room) return;

    // Only host can start
    if (socket.id !== room.hostId) {
      return; 
    }

    // Set first turn
    const playerIds = Object.keys(room.players);
    room.currentTurn = playerIds[0];

    // Notify all clients
    io.to(roomId).emit("GAME_STARTED", {
      roomId,
      hostId: room.hostId,
      currentTurn: room.currentTurn,
      players: Object.values(room.players)
    });
  });


//   socket.on("SUBMIT_WORD", ({ roomId }) => {
//   const room = global.rooms[roomId];
//   if (!room) return;

//   const ids = Object.keys(room.players);
//   let index = ids.indexOf(room.currentTurn);
//   index = (index + 1) % ids.length;

//   room.currentTurn = ids[index];

//   io.to(roomId).emit("TURN_UPDATE", {
//     currentTurn: room.currentTurn
//   });
// });


  socket.on("SUBMIT_WORD", ({ roomId, word }) => {
  const room = global.rooms[roomId];
  if (!room) return;

  const playerIds = Object.keys(room.players);

  // Find current index
  let index = playerIds.indexOf(room.currentTurn);

  // Move to next player
  index = (index + 1) % playerIds.length;

  room.currentTurn = playerIds[index];

  // Broadcast updated turn
  io.to(roomId).emit("TURN_UPDATE", {
    currentTurn: room.currentTurn,
  });
});





    socket.on("disconnect", () => {
      roomManager.handleDisconnect(io, socket);
      console.log("Disconnected:", socket.id);
    });
  });
}
