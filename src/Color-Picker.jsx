import { useState } from "react";

function ColorPicker(){

    const [color,setColor] = useState("#000000");


    function ColorPick(e){
        setColor(e.target.value);
    }


    return(
        <>
        <h1>Color Picker</h1>
        <div className="div" style={{backgroundColor : color,width : "100px",height:"100px"}}>
            <p>color: {color}</p>
        </div> <br />
        <label htmlFor="color"> select a color: </label>
        <input type="color" value={color} id="color"  onChange={ColorPick}  />
        </>
    )

}

export default ColorPicker