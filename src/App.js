import './App.css';
import './style.css';
import api from './api/axiosConfig';
import {useState, useEffect} from 'react';
import Layout from './components/Layout';
import {Routes, Route} from 'react-router-dom';
import Home from './components/home/Home';
import Navbar from './components/navBar/Navbar';
import { Container } from 'react-bootstrap';

function App() {

  const [patches, setPatches] = useState();

  const getPatches = async () =>{
    try{
      const response = await api.get("/api/patches");

      console.log(response.data);

      setPatches(response.data.data);
    }catch(err){
      console.log(err);
    }
    
  }

  useEffect(() =>{
    getPatches();
  },[])

  return (
    <div className="App" >
      <Navbar/>
      <Container>
        <Routes>
          <Route path="/" element={<Layout/>}>
            <Route path="/" element={<Home patches={patches}/>}/>
            <Route path="/login"/>
            <Route path="/signup"/>
          </Route>
        </Routes>
      </Container>
    </div>
  );
}

export default App;
