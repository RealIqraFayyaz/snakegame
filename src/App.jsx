import Header from "./components/Header";
import Snakes from "./components/Snakes";
import Board from "./components/Board";

export default function App() {
  return (
    <div>
      <Header />
      <div className="board">
        <Snakes />
        <Board />
      </div>
    </div>
  );
}