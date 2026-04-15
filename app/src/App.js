
import Content from './Content';
import Footer from './Footer';
import './App.css';
import { useState,useEffect } from 'react';
import AddItem from './AddItem.js';
import SearchItem from './SearchItem.js';
import apiRequest from './apiRequest.js';
function App() {
      const API_URL ='http://localhost:3500/items';
      const [items,setitems] = useState([]);
      const [fetchErr,setfetchErr]=useState(null);
      const [isload,setisload]=useState(true);
    useEffect(()=>{
      const fetchItem=async ()=>{
        try{
          const response=await fetch(API_URL);
          if(!response.ok) throw Error("data not received");
          const listItems=await response.json();
          setitems(listItems);
          setfetchErr(null);
        }
        catch(err){
          setfetchErr(err.message);
        }
        finally{
          setisload(false)
        }
      }
      setTimeout(() => {
        
   
      (async()=> await fetchItem())()},2000)
      },[])
      const handlecheck =async (id)=>{
          const l1 = items.map((item) => 
          item.id === id ? {...item,checked:!item.checked}:item)
          setitems(l1)
          const myItem=l1.filter((item)=>item.id===id)
          const Updatedet={
          method:'PATCH', 
          headers:{
            'content-type':'application/json'
          },
          body:JSON.stringify({checked:myItem[0].checked})
        }
        const requrl=`${API_URL}/${id}`
        const result=await apiRequest(requrl,Updatedet)
        if (result) setfetchErr(result)
      }
         

      
      const handledel =async (id)=>{
          const l2=items.filter((item)=>
          item.id!==id)
          setitems(l2)
          const deleteop={method:'DELETE'}
          const requrl=`${API_URL}/${id}`
          const result=await apiRequest(requrl,deleteop)
          if (result) setfetchErr(result)
  
      }
      const [newItem,setNewItem]=useState('')
      const [search,setSearch]=useState('')
      const addItem=async(item)=>{
        const id=items.length ? items[items.length-1].id+1:1;
        const addnew={id,checked:false,item}
        const listItem=[...items,addnew]
        setitems(listItem)
        const postOp={
          method:'POST', 
          headers:{
            'content-type':'application/json'
          },
          body:JSON.stringify(addnew)
        }
        const result=await apiRequest(API_URL,postOp)
        if (result) setfetchErr(result)
      }
      const handlesubmit = (e)=>{
        e.preventDefault()
        if(!newItem) return;
        addItem(newItem)
        setNewItem('')
      }
  return(
    <div className="App">

      <AddItem 
        newItem={newItem}
        setNewItem={setNewItem}
        handlesubmit={handlesubmit}/>
      <SearchItem
      search={search}
      setSearch={setSearch}/>
      <main>
        {fetchErr && <p>{`Error:${fetchErr}`}</p>}
        {isload && <p>loading items..</p>}
        {!isload && !fetchErr && <Content
          items = {items.filter(item=>(item.item).toLowerCase().includes(search.toLowerCase()))}
          handlecheck = {handlecheck} 
          handledel = {handledel}
          />}
      </main>  
        <Footer 
        length={items.length}
        />
    </div>
  );
}

export default App;
