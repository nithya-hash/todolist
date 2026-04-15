const Button=({buttontext,req,setreq})=>{
    return(
        <button
        className={buttontext=== req 
            ? "selected":null}
        type="button"
        onClick={()=>setreq(buttontext)}
        >
            {buttontext}
        </button>
    )
}
export default Button