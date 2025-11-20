import { Link } from "react-router-dom"

const Navbar = ()=>{
    return(
        
        <div className="navbarcard">
            <div className="logo">
                <h2>Movie Buff!!</h2>
            </div>
            <div className="navbardesign">
                <Link className="navdesign" to ="/">Title</Link>
                <Link  className="navdesign" to = "/banner">banner</Link>
                <Link  className="navdesign" to = "/crew">Crew</Link>
                <Link className="navdesign" to = "/tickets">Tickets</Link>
                <Link className="navdesign" to = "/service">Service</Link>
            </div>
        </div>
    )
}
export default Navbar;