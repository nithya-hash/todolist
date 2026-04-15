// LineItem.js
import React from 'react';
import { FaTrashAlt } from 'react-icons/fa';

const LineItem = ({ item, handlecheck, handledel }) => {
  return (
    <li key={item.id}>
                         <input type = "checkbox" 
                         onChange={()=> handlecheck(item.id)}
                         checked = {item.checked}>
                         </input>
                         <label
                             style={(item.checked)?{textDecoration:'line-through'}:null}
                             onDoubleClick={()=>handlecheck(item.id)}>
                             {item.item}</label>
                         <FaTrashAlt 
                         
                           role="button"
                           onClick={()=>handledel(item.id)}
                           tabIndex="0"/>
                     </li>
  );
};

export default LineItem;
