let  value = "A"
const Service = ()=>{

    const handleclick = ()=>{
        value = value === "B" ? "B" : "A";
        window.location.reload();
    }
    return(
        <>
        <div>
            <h1>Service Page</h1>
            <h2>value:{value}</h2>
        

        <button onClick={handleclick}>Change Value</button>
        </div>
        </>
    )

}
export default Service;