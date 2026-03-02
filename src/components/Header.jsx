import { Link } from "react-router-dom";

export default function Header() {
  return (
   <header>
  <h1 className="logo">
    <Link to="/">FlowerPlant 🥀🪄🌿</Link>
  </h1>

  <nav>
    <Link className="linktext" to="/">Home</Link>
    <Link className="linktext" to="/create">My Plants</Link>
    <Link className="linktext" to="/about">About Us</Link>
  </nav>
</header>
  );
}