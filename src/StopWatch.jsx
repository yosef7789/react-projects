import { useState,useEffect,useRef,} from "react";

function StopWatch(){
        const[elapsedTime,setElapsedTime] = useState(0);
        const[isRunning,setIsRunning] = useState(false);
        const intervalIdRef = useRef(null);
        const startTimeRef = useRef(0); 


        useEffect(()=>{
            if(isRunning){
                intervalIdRef.current = setInterval(()=>{
                    setElapsedTime(Date.now() - startTimeRef.current);
                },10)                
            }

            return () => clearInterval(intervalIdRef.current);
        },[isRunning])
        

        function Start(){
            if(!isRunning){
                setIsRunning(true);
                startTimeRef.current = Date.now() - elapsedTime;
            }

        }
        function Stop(){
            if(isRunning){
                setIsRunning(false);
            }
        }
        function Reset(){
            setElapsedTime(0);
            setIsRunning(false);

        }

        function DispalyTime(){
            
            let min = Math.floor((elapsedTime /(1000 * 60) % 60));
            let sec = Math.floor((elapsedTime /(1000) % 60));
            let milsec = Math.floor((elapsedTime % 1000) / 10);

            min = min.toString().padStart(2,0);
            sec = sec.toString().padStart(2,0);
            milsec = milsec.toString().padStart(2,0);
            

            return `${min}:${sec}:${milsec}`
        }


    return (
        <div style={{width:"60%",textAlign:"center",justifyContent:"center",margin:"auto",padding:"20px",border:"2px solid black",borderRadius:"10px"}}>
            <span style={{fontSize:"4rem",fontFamily:"arial,san-serif"}}>{DispalyTime()}</span> <br/>
            <button onClick={Start}  style={{fontSize:"2rem",margin:"10px",padding:"5px"}}>Start</button>
            <button onClick={Stop}  style={{fontSize:"2rem",margin:"10px",padding:"5px"}}>Stop</button>
            <button onClick={Reset}  style={{fontSize:"2rem",margin:"10px",padding:"5px"}}>Reset</button>
        </div>
    );

}
export default StopWatch
