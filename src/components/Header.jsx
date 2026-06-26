import { Link, NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header>
      <h1>
        <Link to="/">Router Mission Blog</Link>
      </h1>

      <nav>
        <NavLink
          to="/"
          style={({ isActive }) => ({
            fontWeight: isActive ? "bold" : "normal",
          })}
        >
          Home
        </NavLink>{" "}
        <NavLink
          to="/posts"
          style={({ isActive }) => ({
            fontWeight: isActive ? "bold" : "normal",
          })}
        >
          Posts
        </NavLink>{" "}
        <NavLink
          to="/posts/new"
          style={({ isActive }) => ({
            fontWeight: isActive ? "bold" : "normal",
          })}
        >
          Write
        </NavLink>
      </nav>

      <hr />
    </header>
  );
}
