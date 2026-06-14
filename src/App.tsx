import { useEffect, useState } from "react";
import "./App.css";
import HomePage from "./components/homePage";
import Details from "./components/details";
import AddNew from "./components/addNew";

import Recepti from "./types";

function App() {
  const [stran, setStran] = useState('home');
  const [podatki, setPodatki] = useState<Recepti[]>([]);
  const [podrobnosti, setPodrobnosti] = useState<string>("0");

  const pridobiPodatke = async () => {
    try {
      const answer = await fetch("http://localhost:3000/recepti");
      const data = await answer.json()
      setPodatki(data);
    } catch (e) {
      console.log("hell nah: ", e)
    }
  }

  useEffect(() => {
    pridobiPodatke();
  }, []);

  function spremeniStran(novaStran: string) {
    setStran(novaStran);
  }

  function spremeniPodrobnosti(novaPodrobnosti: string) {
    spremeniStran('podrobnosti');
    if (novaPodrobnosti === "-1") {
      spremeniStran('home');
    } else {
      setPodrobnosti(novaPodrobnosti);
    }
    pridobiPodatke();
  }

  const izrisiStran = () => {
    switch (stran) {
      case 'home':
        return <HomePage podatki={podatki} spremeniPodrobnosti={spremeniPodrobnosti} spremeniStran={spremeniStran} />;
      case 'podrobnosti':
        return <Details podatki={podatki} podrobnosti={podrobnosti} spremeniPodrobnosti={spremeniPodrobnosti} />;
      case 'dodaj':
        return <AddNew spremeniPodrobnosti={spremeniPodrobnosti} />;
    }
  };

  return (
    izrisiStran()
  );
}

export default App;
