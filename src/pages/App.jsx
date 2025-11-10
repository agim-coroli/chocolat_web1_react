import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from '../components/Layout/Layout.jsx';
import Home from '../components/Home/Home.jsx';
import About from '../components/About/About.jsx';
import Contact from '../components/Contact/Contact.jsx';
import Recette1 from '../components/Recettes/Recette1/Recette1.jsx';
import Recette2 from '../components/Recettes/Recette2/Recette2.jsx';
import Recette3 from '../components/Recettes/Recette3/Recette3.jsx';
import Recette4 from '../components/Recettes/Recette4/Recette4.jsx';
import Recette5 from '../components/Recettes/Recette5/Recette5.jsx';
import Recette6 from '../components/Recettes/Recette6/Recette6.jsx';
import Recette7 from '../components/Recettes/Recette7/Recette7.jsx';
import Recette8 from '../components/Recettes/Recette8/Recette8.jsx';
import Recette9 from '../components/Recettes/Recette9/Recette9.jsx';
import Recette10 from '../components/Recettes/Recette10/Recette10.jsx';
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/recette1" element={<Recette1 />} />
          <Route path="/recette2" element={<Recette2 />} />
          <Route path="/recette3" element={<Recette3 />} />
          <Route path="/recette4" element={<Recette4 />} />
          <Route path="/recette5" element={<Recette5 />} />
          <Route path="/recette6" element={<Recette6 />} />
          <Route path="/recette7" element={<Recette7 />} />
          <Route path="/recette8" element={<Recette8 />} />
          <Route path="/recette9" element={<Recette9 />} />
          <Route path="/recette10" element={<Recette10 />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App