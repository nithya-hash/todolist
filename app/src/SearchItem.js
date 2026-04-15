import React from "react";
const SearchItem=({search,setSearch})=>{
    return(
        <form>
            <label>SEARCH:</label>
            <input
            type="text"
            placeholder="search item"
            id="search"
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
            />

            
        </form>

    );

};
export default SearchItem;