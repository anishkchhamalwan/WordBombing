import { useParams, useLocation, useNavigate } from "react-router-dom";
import "../styles/pages.css";
import { useEffect, useState } from "react";
import { useSocket } from "../context/SocketContext";


export default function Lobby() {
  const { roomId } = useParams();
  const { state } = useLocation();
  const socket = useSocket();
  const [hostId, setHostId] = useState(null);

  const isHost = socket.id === hostId;
 

  const navigate = useNavigate();

  const [players, setPlayers] = useState([]);

  useEffect(() => {
  socket.connect();

  socket.emit("JOIN_ROOM", {
    roomId,
    playerName: state?.name
  });

  socket.on("ROOM_UPDATE", (data) => {
    setPlayers(data.players);
    setHostId(data.hostId);
  });

  socket.on("GAME_STARTED", (data) => {
    navigate(`/game/${roomId}`, { state: data });
  });


  return () => {
    socket.off("ROOM_UPDATE");
    socket.off("GAME_STARTED");
  };
}, []);


  return (
    <div className="page">
      <h2>Room: {roomId}</h2>

      <h3>Players</h3>
      <div className="list">
        {players.map((p) => (
          <div className="list-item" key={p.id}>{p.name}</div>
        ))}
      </div>

      {isHost && (
  <button onClick={() => socket.emit("START_GAME", { roomId })}>
    Start Game
  </button>
)}


    </div>
  );
}
