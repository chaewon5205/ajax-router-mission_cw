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
          className={({ isActive }) => ({
            fontWeight: isActive ? "bold" : "normal",
          })}
        >
          Home
        </NavLink>{" "}
        <NavLink
          to="/posts"
          className={({ isActive }) => ({
            fontWeight: isActive ? "bold" : "normal",
          })}
        >
          Posts
        </NavLink>{" "}
        <NavLink
          to="/posts/new"
          className={({ isActive }) => ({
            fontWeight: isActive ? "bold" : "normal",
          })}
        >
          Write
        </NavLink>
      </nav>
    </header>
  );
}
