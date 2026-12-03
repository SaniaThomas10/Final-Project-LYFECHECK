
import { NavLink } from "react-router-dom";
import "./Navbar.css";

// gets the initials from the user's name
function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function Navbar() {

  // name of the user for the final project
  const userName = "Sania Thomas";

  // gets the user's initials for the profile circle
  const initials = getInitials(userName);

  return (
    <header className="navbar">

      {/* top section of the navbar */}
      <div className="navbar-top">

        {/* lyfe check logo */}
        <NavLink to="/" className="navbar-logo">
          <img
            src="/images/lyfe-check-logo.png"
            alt="LYFE CHECK Logo"
          />
        </NavLink>

        {/* profile section on the right */}
        <div className="navbar-actions">

          {/* profile circle with the user's initials */}
          <NavLink
            to="/profile"
            className="navbar-profile"
            aria-label="Profile"
          >
            {initials}
          </NavLink>

        </div>
      </div>

      {/* navigation links */}
      <nav className="navbar-links">

        <NavLink to="/" end>
          Home
        </NavLink>

        <NavLink to="/calendar">
          Calendar
        </NavLink>

        <NavLink to="/todo">
          To-Do
        </NavLink>

        <NavLink to="/journal">
          Journal
        </NavLink>

      </nav>
    </header>
  );
}

export default Navbar;
