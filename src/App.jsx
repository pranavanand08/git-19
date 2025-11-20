import { Routes , Route } from "react-router-dom";
import Navbar from "./component/navbar";
import TitleCard from "./component/titlecard"
import Banner from "./component/banner";
import Crew from "./component/crew";
import Tickets from "./component/Tickets";
import Service from "./component/service";
import "./App.css";

const App = ()=>{
    return(
        <>
        <Navbar/>
   <Routes>
<Route path="/" element={<TitleCard/>}/>
<Route path="/banner" element={<Banner/>}/>
<Route path="/crew" element={<Crew/>}/>
<Route path="/tickets" element={<Tickets/>}/>
<Route path = "/service" element={<Service/>}/>
    </Routes>

        </>
    );

};
export default App;