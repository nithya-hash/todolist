import React from 'react';
import { FaPlus } from 'react-icons/fa';
const AddItem = ({newItem,setNewItem,handlesubmit}) => {

  return (
    <form onSubmit={handlesubmit}>
        <label htmlfor="additem">ADD ITEM:</label>
        <input 
        autoFocus
        type="text" 
        placeholder='add item'
        id='additem'
        required
        value={newItem}
        onChange={(e)=>setNewItem(e.target.value)}
        />
        <button type='submit'
        aria-label='add item'
        >
        <FaPlus/>
        </button>
    </form>
  );
};

export default AddItem;
