import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/pages.css";
import axios from "axios";

export default function Home() {
  const [name, setName] = useState("");
  const [roomId, setRoomId] = useState("");
  const navigate = useNavigate();

  const createRoom = async () => {
    const res = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/room/create-room`);
    navigate(`/lobby/${res.data.roomId}`, { state: { name } });
  };

  return (
    <div className="page">
      <h1>Word Bluffin</h1>

      <input
        placeholder="Your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={createRoom}>Create Room</button>

      <input
        placeholder="Enter Room ID"
        value={roomId}
        onChange={(e) => setRoomId(e.target.value.toUpperCase())}
      />

      <button onClick={() => navigate(`/lobby/${roomId}`, { state: { name } })}>
        Join Room
      </button>
    </div>
  );
}
