import React from "react";

import ItemList from "./ItemList";

const Content = ({items,handlecheck,handledel}) => {
 return(
       <>
        {(items.length) ? (
            <ItemList
            items = {items}
            handlecheck = {handlecheck} 
            handledel = {handledel}
            />
         ):(<p>list empty</p>)

    }
    
</>
 );
}
export default Content;