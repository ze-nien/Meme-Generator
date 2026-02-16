import { useEffect, useState } from "react";
import GenerateImg from "./GenerateImg";
import Header from "./Header";
import TextInput from "./TextInput";
import Window from "./Window";

function App() {
  const [allMemes, setAllMemes] = useState([]);
  const [meme, setMeme] = useState({
    topText: "One does not simply",
    bottomText: "Walk into Mordor",
    imgURL: "https://i.imgflip.com/1bij.jpg",
  });

  useEffect(() => {
    fetch("https://api.imgflip.com/get_memes")
      .then((res) => res.json())
      .then((json) => {
        if (json.success) {
          setAllMemes(json.data.memes);
        }
      })
      .catch((err) => console.error("抓取失敗:", err));
  }, []);

  const generateImgBtn = () => {
    const random = Math.floor(Math.random() * allMemes.length);
    const url = allMemes[random].url;
    setMeme((prev) => ({ ...prev, imgURL: url }));
  };

  const changeText = (text, input) => {
    setMeme((prev) => ({
      ...prev,
      [input]: text,
    }));
  };

  return (
    <>
      <Header />
      <TextInput
        topText={meme.topText}
        bottomText={meme.bottomText}
        changeText={changeText}
        generateImgBtn={generateImgBtn}
      />
      <GenerateImg
        topText={meme.topText}
        bottomText={meme.bottomText}
        imgURL={meme.imgURL}
      />
      <Window />
    </>
  );
}

export default App;
