import { useContext } from "react";
import { CreateItem } from "./context/TaskContext";

export default function PopapAlirt ({className}){
    const { popap } = useContext(CreateItem);
    return(
        <div className={`popap ${className}`}>
            <p>{popap.message}</p>
        </div>
    )
}