import "./App.css";
import { Footer } from "./layout/footer/Footer";
import { Header } from "./layout/header/Header";
import { Reviews } from "./layout/sections/reviews/Reviews";
import { Skills } from "./layout/sections/skills/Skills";
import { Specializations } from "./layout/sections/specializations/Specializations";

function App() {
  return (
    <div className="App">
      <Header />
      <Skills />
      <Specializations />
      <Reviews />
      <Footer />
    </div>
  );
}

export default App;
