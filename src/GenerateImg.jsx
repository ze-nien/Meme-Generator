import React from "react";
import styles from "./GenerateImg.module.css";

const GenerateImg = ({ topText, bottomText, imgURL }) => {
  return (
    <div className={styles.imgContainer}>
      <img src={imgURL} alt="" />
      <span className={`${styles.text} ${styles.overlayTopText}`}>
        {topText}
      </span>
      <span className={`${styles.text} ${styles.overlayBottomText}`}>
        {bottomText}
      </span>
    </div>
  );
};

export default GenerateImg;
