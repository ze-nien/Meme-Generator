import { useState } from "react";
import GenerateImg from "./GenerateImg";
import Header from "./Header";
import TextInput from "./TextInput";

function App() {
  const [name, setName] = useState({
    topText: "One does not simply",
    bottomText: "Walk into Mordor",
    imgURL: "https://i.imgflip.com/1bij.jpg",
  });

  const changeText = (text, input) => {
    setName((prev) => ({
      ...prev,
      [input]: text,
    }));
  };

  return (
    <>
      <Header />
      <TextInput
        topText={name.topText}
        bottomText={name.bottomText}
        changeText={changeText}
      />
      <GenerateImg
        topText={name.topText}
        bottomText={name.bottomText}
        imgURL={name.imgURL}
      />
    </>
  );
}

export default App;
