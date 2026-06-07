import Match from "../models/Match.js";

// In-memory rooms directory
// roomCode -> { roomCode, players: [{ id, username, symbol }], board, isXTurn, winner, isDraw }
const rooms = new Map();

// Helper to evaluate winner
const winningCombinations = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

const checkWinner = (board) => {
  for (let combination of winningCombinations) {
    const [a, b, c] = combination;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
};

export default function socketHandler(io) {
  io.on("connection", (socket) => {
    console.log(`User connected: ${socket.id}`);

    // CREATE ROOM
    socket.on("createRoom", ({ username }) => {
      // Generate unique 6-character alphabetic/numeric room code
      let roomCode;
      do {
        roomCode = Math.random().toString(36).substring(2, 8).toUpperCase();
      } while (rooms.has(roomCode));

      const roomState = {
        roomCode,
        players: [{ id: socket.id, username, symbol: "X" }],
        board: Array(9).fill(null),
        isXTurn: true,
        winner: null,
        isDraw: false
      };

      rooms.set(roomCode, roomState);
      socket.join(roomCode);

      socket.emit("roomCreated", {
        roomCode,
        symbol: "X",
        players: roomState.players
      });
      console.log(`Room created: ${roomCode} by host ${username}`);
    });

    // JOIN ROOM
    socket.on("joinRoom", ({ roomCode, username }) => {
      const formattedCode = roomCode.trim().toUpperCase();
      const room = rooms.get(formattedCode);

      if (!room) {
        socket.emit("roomError", "Room not found. Check code.");
        return;
      }

      if (room.players.length >= 2) {
        socket.emit("roomError", "Room is already full.");
        return;
      }

      // Add joiner as Player O
      room.players.push({ id: socket.id, username, symbol: "O" });
      socket.join(formattedCode);

      socket.emit("roomJoined", {
        roomCode: formattedCode,
        symbol: "O",
        players: room.players
      });

      // Announce match starting to both clients
      io.to(formattedCode).emit("gameStart", {
        players: room.players,
        board: room.board,
        isXTurn: room.isXTurn
      });

      console.log(`Player ${username} joined Room ${formattedCode}`);
    });

    // MAKE MOVE
    socket.on("makeMove", async ({ roomCode, index }) => {
      const room = rooms.get(roomCode);
      if (!room) return;

      const player = room.players.find((p) => p.id === socket.id);
      if (!player) return;

      // Validate turn
      const currentSymbol = room.isXTurn ? "X" : "O";
      if (player.symbol !== currentSymbol) {
        return; // Reject move if not this player's turn
      }

      // Update slot
      if (room.board[index] || room.winner || room.isDraw) return;
      room.board[index] = player.symbol;

      const gameWinner = checkWinner(room.board);
      if (gameWinner) {
        room.winner = gameWinner;
        io.to(roomCode).emit("gameOver", {
          board: room.board,
          winner: gameWinner,
          isDraw: false
        });

        // Save result asynchronously to database
        try {
          const host = room.players.find((p) => p.symbol === "X");
          const guest = room.players.find((p) => p.symbol === "O");
          await Match.create({
            playerX: host.username,
            playerO: guest.username,
            winner: gameWinner,
            mode: "online"
          });
          console.log(`Saved match results to MongoDB (Winner: ${gameWinner})`);
        } catch (err) {
          console.error("Mongoose save error:", err);
        }
      } else if (!room.board.includes(null)) {
        room.isDraw = true;
        io.to(roomCode).emit("gameOver", {
          board: room.board,
          winner: null,
          isDraw: true
        });

        // Save draw result to database
        try {
          const host = room.players.find((p) => p.symbol === "X");
          const guest = room.players.find((p) => p.symbol === "O");
          await Match.create({
            playerX: host.username,
            playerO: guest.username,
            winner: null,
            mode: "online"
          });
          console.log("Saved match results to MongoDB (Draw)");
        } catch (err) {
          console.error("Mongoose save error:", err);
        }
      } else {
        // Toggle Turn
        room.isXTurn = !room.isXTurn;
        io.to(roomCode).emit("moveMade", {
          board: room.board,
          isXTurn: room.isXTurn
        });
      }
    });

    // RESTART ROUND
    socket.on("restartGame", ({ roomCode }) => {
      const room = rooms.get(roomCode);
      if (!room) return;

      // Reset room data
      room.board = Array(9).fill(null);
      room.isXTurn = true;
      room.winner = null;
      room.isDraw = false;

      io.to(roomCode).emit("gameRestarted", {
        board: room.board,
        isXTurn: room.isXTurn
      });
      console.log(`Room ${roomCode} game restarted`);
    });

    // DISCONNECT
    socket.on("disconnect", () => {
      console.log(`User disconnected: ${socket.id}`);

      // Scan all rooms to see if disconnected socket was a player
      for (const [roomCode, room] of rooms.entries()) {
        const playerIndex = room.players.findIndex((p) => p.id === socket.id);
        if (playerIndex !== -1) {
          // Notify remaining player in room
          io.to(roomCode).emit("playerDisconnected", {
            message: "Opponent has disconnected."
          });
          // Remove room from active memory
          rooms.delete(roomCode);
          console.log(`Cleaned up Room ${roomCode} due to host/opponent disconnect`);
        }
      }
    });
  });
}
