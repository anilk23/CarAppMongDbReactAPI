
import { BrowserRouter, Link, Route,Routes } from 'react-router-dom';
import './App.css';
import { ManageCars } from './ManageCars/ManageCars';
import { Home } from './ManageCars/Home';

function App() {
  return (
    <BrowserRouter>
    <div>
        <div id="header">
            <h2>Car App</h2>
        </div>
        <div id="left">
          <div className='divNav'>
            <Link to='/manage-cars' >Manage Cars</Link>
          </div>
        </div>
        <div id="main">
          
            <Routes>
              <Route path='/' element={<Home/>}></Route>
              <Route path='/manage-cars' element={<ManageCars/>}></Route>
            </Routes>
          
        </div>
    </div>
    </BrowserRouter>
  );
}

export default App;
