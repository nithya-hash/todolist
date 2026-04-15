// ItemList.js
import React from 'react';

import LineItem from './LineItem';
const ItemList = ({items,handlecheck,handledel}) => {
  return (
         <ul>
             {items.map((item) => (
                <LineItem
                  item = {item}
                  key={item.id}
                  handlecheck = {handlecheck} 
                  handledel = {handledel} 
                />
             ))}
             
         </ul>
         
    
  );
};

export default ItemList;

