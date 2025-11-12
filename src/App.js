import logo from './logo.svg';
import './App.css';
import {BrowserRouter , Routes , Route} from 'react-router-dom'
import Film from './Film';
import Poster from './Poster';
function App() {
  return (
   <BrowserRouter>
   <Routes>
    <Route path='/' element={<Film/>}></Route>
    <Route path='/detail/:id' element={<Poster/>}></Route>
   </Routes>
   </BrowserRouter>
  );
}

export default App;
