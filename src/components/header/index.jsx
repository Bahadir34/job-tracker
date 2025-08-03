import React from "react";
import styles from "./header.module.scss";
import { NavLink } from "react-router-dom";

const Header = () => {
  // todo : aktif olani goster
  return (
    <header className={styles.header}>
      <div>
        <img src="/logo.png" alt="logo" />
        <h2>Follow Applications</h2>
      </div>
      <nav>
        <NavLink className={(e) => (e.isActive ? styles.active : "")} to={"/"}>
          Applications
        </NavLink>
        <NavLink
          className={(e) => (e.isActive ? styles.active : "")}
          to={"/form"}
        >
          New Application
        </NavLink>
      </nav>
    </header>
  );
};

export default Header;
