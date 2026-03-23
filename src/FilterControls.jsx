export default function TasksFilter ({activeFilter, onChange}){
    return(
        <>
        <button className={activeFilter == "unfinished" ? "activ" : ""} onClick={()=>onChange("unfinished")}>غير منجز</button>
        <button className={activeFilter == "finished" ? "activ" : ""} onClick={()=>onChange("finished")}>منجز</button>
        <button className={activeFilter == "all" ? "activ" : ""} onClick={()=>onChange("all")}>الكل</button>
        </>
    )
}