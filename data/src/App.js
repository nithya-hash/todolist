
import './App.css';
import { useEffect, useState } from 'react';
import List from './List';
import Form from './Form';
const API_URL=`https://jsonplaceholder.typicode.com/`;
function App() {

  const [req,setreq]=useState(`users`);
  const [items,setitems]=useState([]);
  useEffect(
    ()=>{
      const fetchitems =async()=>{
      try{
        const response=await fetch(`${API_URL}${req}`);
        const data = await response.json();
        setitems(data);
      }catch(err){
        console.log(err);
      }
    }
    fetchitems();
},[req])
  return (
    <div className="App">
      <Form req={req}
      setreq={setreq}
      />
      <List
      items={items}
      />
    </div>
  );
}

export default App;
