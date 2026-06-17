import { useState,useEffect } from "react";

function DigitalClock(){
    const[clock,setClock] = useState(new Date());

    useEffect(()=> {
        const intervalId = setInterval(()=> {
            setClock(new Date());
        },1000);

        return()=> {clearInterval(intervalId)} 
    },[clock])

    function updatesTime(){

        let hour = clock.getHours();
        const min = clock.getMinutes();
        const sec = clock.getSeconds();
        const meridiem = hour >=12 ? "PM" : "AM";

        hour = hour % 12 || 12;

        return `${padZero(hour)}:${padZero(min)}:${padZero(sec)}:${meridiem}`;

        function padZero(num){
            return (num < 10 ? "0" : "") + num;
        }
        
    }

    return (<>
            <h1 style={{backgroundColor:"lightblue", fontSize:"4rem", textAlign:"center"}}>{updatesTime()}</h1>
    </>);

}
export default DigitalClock




