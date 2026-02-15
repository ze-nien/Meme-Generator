import React from "react";
import styles from "./Header.module.css";

const Header = () => {
  return (
    <>
      <div className={styles.headerContainer}>
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBecjc4sM4NWcReSqwNpr9BZVDC3no94Eh7g&s"
          alt=""
        />
        <h1>Meme Generator</h1>
      </div>
    </>
  );
};

export default Header;
