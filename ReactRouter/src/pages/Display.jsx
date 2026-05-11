import { Link } from "react-router-dom"

const Display = () => {
    const User = JSON.parse(localStorage.getItem("user")) || []
  return (
    <>
      {User.map((item,index)=>(
        <div className="card" key={index}>
                <p>Name : {item.Name}</p>
                <p>Email : {item.Email}</p>
                <p>Password : {item.Password}</p>
                <Link to={`/Delete/${index}`}>
      Delete This User
      </Link>
      <Link to={`/Edite/${index}`}>Edite User</Link>
      <hr/>
      

        </div>
      ))}
      
      </>
      
  )
}

export default Display
