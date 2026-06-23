import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import ProductCard  from './components/ProductCard'
import {usestate} from "react";

const App = () =>{
  const [count,setCount]=useState(0);
  return(
   <div>
    <h1>{count}</h1>
    <button onClick={()=>setCount(count+1)}>increase</button>
    <button onClick={()=>setCount(count-1)}>decrease</button>
   </div>
  );
        };
export default App
