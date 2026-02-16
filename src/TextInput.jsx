import React from "react";
import styles from "./TextInput.module.css";
const TextInput = ({ generateImgBtn, topText, bottomText, changeText }) => {
  return (
    <div className={styles.container}>
      <div className={styles.textInputGroup}>
        <div className={styles.textContainer}>
          <label htmlFor="topText"> Top Text </label>
          <input
            type="text"
            name="topText"
            id="topText"
            onChange={(e) => changeText(e.target.value, e.target.id)}
            value={topText}
          />
        </div>
        <div className={styles.textContainer}>
          <label htmlFor="bottomText">Bottom Text </label>
          <input
            type="text"
            name="bottomText"
            id="bottomText"
            onChange={(e) => changeText(e.target.value, e.target.id)}
            value={bottomText}
          />
        </div>
      </div>
      <button onClick={generateImgBtn}>Get a new meme image</button>
    </div>
  );
};

export default TextInput;
