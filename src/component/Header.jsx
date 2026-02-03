import React, { useState } from "react";
import styles from "./Header.module.css";
import { FaBars, FaTimes } from "react-icons/fa";
import {Link, useNavigate} from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {/* Logo */}
        <div onClick={()=>navigate('/')} className={styles.logo}>Consultify</div>

        {/* Nav */}
        <nav className={`${styles.nav} ${open ? styles.open : ""}`}>
          <Link to='/about'>about</Link>
          <Link to='/services'>Services</Link>
          <Link to='/whyus'>Why Us</Link>
          <Link to='/process'>Process</Link>
          <Link to='/contact' className={styles.cta}>Book a Call</Link>
        </nav>

        {/* Mobile toggle */}
        <button
          className={styles.toggle}
          onClick={() => setOpen(!open)}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>
    </header>
  );
};

export default Header;
