import React from "react";
import { NavLink } from "react-router";

const Header = () => {
  return (
    <div>
      <h3>This is header</h3>
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/mobiles">Mobile</NavLink>
        <NavLink to="/users">Users</NavLink>
        <NavLink to="/users2">Users2</NavLink>
      </nav>
    </div>
  );
};

export default Header;
