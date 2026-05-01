import './App.css';
import Login from './Login/Login';
import Register from './Registration/Register';
import Home from './Home/Home';
import Getdetails from './Resume/FillDetails/Getdetails';
import { Route, Routes } from 'react-router-dom';
import DefaultResume from './Resume/DefaultResume/DefaultResume';
import Interface from './Resume/Interface/Interface';
import UpdateResume from "./Resume/UpdateResume/UpdateResume"
import ResumeContainer from './Resume/Themes/ResumeContainer';

function App() {
  return (
    <div className='app-div'>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home />} />
        <Route path="/getdetails" element={<Getdetails />} />
        <Route path="/resume" element={<Interface />} />
        <Route path="/resume/defaultres/:id" element={<DefaultResume />} />
        <Route path="/resume/update/:id" element={<UpdateResume />} />
        <Route path="/resume/:id" element={<ResumeContainer />} />
      </Routes>
    </div>
  );
}

export default App;
