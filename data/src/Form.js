
import Button from "./Button";
const Form=({req,setreq})=>{
    return(
        <form onSubmit={(e)=>e.preventDefault()}>
            <Button
            buttontext="users"
            req={req}
            setreq={setreq}/>
            <Button
            buttontext="posts"
            req={req}
            setreq={setreq}/>
            <Button
            buttontext="comments"
            req={req}
            setreq={setreq}/>
        </form>
    )
}
export default Form