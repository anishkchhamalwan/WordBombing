export class RoomManager {
  constructor() {
    global.rooms = {};     // Global so REST routes can read it
  }

  createRoom(roomId) {
    if (!global.rooms[roomId]) {
      global.rooms[roomId] = {
        players: {},
        hostId: null,
        currentTurn: null,
      };
    }
  }

  joinRoom(io, socket, roomId, playerName) {
    // Ensure room exists
    this.createRoom(roomId);

    const room = global.rooms[roomId];

    // If room empty → this player becomes host
    if (!room.hostId) {
      room.hostId = socket.id;
    }

    room.players[socket.id] = {
      id: socket.id,
      name: playerName,
    };

    socket.join(roomId);

    io.to(roomId).emit("ROOM_UPDATE", {
      players: Object.values(room.players),
      hostId: room.hostId,
    });
  }

  leaveRoom(io, socket, roomId) {
    const room = global.rooms[roomId];
    if (!room) return;

    delete room.players[socket.id];
    socket.leave(roomId);

    io.to(roomId).emit("ROOM_UPDATE", {
      players: Object.values(room.players),
    });
  }

  handleDisconnect(io, socket) {
    for (let roomId in global.rooms) {
      if (global.rooms[roomId].players[socket.id]) {
        this.leaveRoom(io, socket, roomId);
      }
    }
  }
}
