import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./features/home/home";
import FAQ from "./features/FAQ/faq";
import Gallery from "./features/gallery/gallery";
import Register from "./features/register/register";
import History from "./features/history/history";
import Material from "./features/material/material";
import Activity from "./features/activity/activity";
import Achievements from "./features/achievements/achievements";
import Databasepg from "./features/databasepg/databasepg";


function App() {
  return (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />}></Route>
      <Route path="/faq" element={<FAQ />}></Route>
      <Route path="/gallery" element={<Gallery />}></Route>
      <Route path="/register" element={<Register />}></Route>
      <Route path="/history" element={<History />}></Route>
      <Route path="/material" element={<Material />}></Route>
      <Route path="/activity" element={<Activity />}></Route>
      <Route path="/achievements" element={<Achievements />}></Route>
      <Route path="/databasepg" element={<Databasepg />}></Route>
    </Routes>
  </BrowserRouter>
  );
}

export default App;
