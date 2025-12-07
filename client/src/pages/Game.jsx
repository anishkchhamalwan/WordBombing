import { use, useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import { useSocket } from "../context/SocketContext";

import "../styles/pages.css";

export default function Game() {
  const { roomId } = useParams();
  const socket = useSocket();

  const [players, setPlayers] = useState([]);
  const [currentTurn, setCurrentTurn] = useState(null);
  const [word, setWord] = useState("");
  const {state} = useLocation();

  const isMyTurn = socket.id === currentTurn;

  const submitWord = () => {
  if (!word.trim()) return;

  socket.emit("SUBMIT_WORD", {
    roomId,
    word,
  });

  setWord(""); // clear input
};

  useEffect(() => {
  // Load initial data from navigate state
  if (state) {
    setPlayers(state.players);
    setCurrentTurn(state.currentTurn);
  }

  socket.on("TURN_UPDATE", (data) => {
    setCurrentTurn(data.currentTurn);
  });

  return () => {
    socket.off("TURN_UPDATE");
  };
}, [state]);



  return (
    <div className="page">
      <h2>Room: {roomId}</h2>

      <h1>CH</h1> {/* prompt placeholder */}

      <h3>Timer: 5s</h3>

      <input
      placeholder={isMyTurn ? "Your turn!" : "Wait for your turn"}
      value={word}
      onChange={(e) => setWord(e.target.value)}
      disabled={!isMyTurn}
      onKeyDown={(e) => {
        if (e.key === "Enter" && isMyTurn) submitWord();
      }}
    />



      <h3>Players</h3>

      <div className="list">
      {players.map((p) => (
        <div
          key={p.id}
          className="list-item"
          style={{
            fontWeight: p.id === currentTurn ? "bold" : "normal",
            color: p.id === currentTurn ? "green" : "black"
          }}
        >
          {p.name} {p.id === currentTurn ? "(Playing)" : ""}
        </div>
      ))}
    </div>

      <button disabled>Submit (auto on enter)</button>
    </div>
  );
}
