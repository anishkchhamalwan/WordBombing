import { useNavigate } from "react-router-dom";
import "../styles/pages.css";

export default function Result() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <h1>Winner: You 🎉</h1>

      <div className="list">
        <div className="list-item">1. You</div>
        <div className="list-item">2. Player 2</div>
        <div className="list-item">3. Player 3</div>
      </div>

      <button onClick={() => navigate("/")}>Back Home</button>
    </div>
  );
}
