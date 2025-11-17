import Plot from 'react-plotly.js';
import { useState, useEffect, useRef } from 'react';
import RangeSlider from "./RangeSlider.jsx";


function Graph (numPoints) {

   
    numPoints = 10000;

     

    let a = 0.1;
    let b = 0.1;
    let c = 14; 
    let t = 0.01;

    const[diffX, setDiffX] = useState(10);
    const[diffY, setDiffY] = useState(0);
    const[diffZ, setDiffZ] = useState(10);

    const[xPoints,setXpoints] = useState([]);
    const[yPoints,setYpoints] = useState([]);
    const[zPoints,setZpoints] = useState([]);

    useEffect(() => {

        let x = diffX;
        let y = diffY;
        let z = diffZ;

        const arrayX = [];
        const arrayY = [];
        const arrayZ = [];

        for(let i = 0; i < numPoints; i++) {
            let xt = x + t *  (-1 * (y + z));
            let yt = y + t * (x + (a*y));
            let zt = z + t * (b + z * (x-c));
            x = xt;
            y = yt;
            z = zt;

            arrayX.push(x);
            arrayY.push(y);
            arrayZ.push(z);   
    }

    setXpoints(arrayX);
    setYpoints(arrayY);
    setZpoints(arrayZ);




    }, [diffX,diffY,diffZ]);



    const [newX,setNewX] = useState(1);
    const [newY,setNewY] = useState(-1.5);

    let viewX = 1, viewY = -1.5, xc = 0, yc = 0;

    function rotate () {
        if(isRotating.current) {
            angle.current += 0.5 * Math.PI/180;

            let newX = (viewX-xc) * Math.cos(angle.current) - (viewY-yc) * (Math.sin(angle.current)) + xc;
            let newY = (viewX-xc) * Math.sin(angle.current) + (viewY-yc) * (Math.cos(angle.current)) + yc;

            setNewX(newX);
            setNewY(newY);

            frameID.current = requestAnimationFrame(rotate);
            }
        } 


    const frameID = useRef(null);
    const isRotating = useRef(false);
    const angle = useRef(0);

    useEffect(() => {
        frameID.current = requestAnimationFrame(rotate);
        }, []);


        function stopStartAnimation() {
            isRotating.current = !isRotating.current;
            if(isRotating.current) {
                frameID.current = requestAnimationFrame(rotate);
            }
            else {
                cancelAnimationFrame(frameID.current);
                
            }
            

        }

    function changeXParameter(userX) {
        setDiffX(userX);
    }

    function changeYParameter(userY) {
        setDiffY(userY);
    }

    function changeZParameter(userZ) {
        setDiffZ(userZ);
    }

    


    const layout = {
        autosize: true,
        //width: 650,
        //height: 500,
        title: {text: 'Rössler attractor'}, 
        plot_bgcolor:'black', 
        paper_bgcolor: '#0D0D0D', 
        scene:{xaxis:{visible:false},yaxis:{visible:false},zaxis:{visible:false},camera:{eye:{x:newX,y:newY,z:0.5}}}
        

        }
    
    return (
        <div className='graph'>
            <Plot 
            data = {[{
                type: 'scatter3d',
                mode: 'lines',
                x: xPoints,
                y: yPoints,
                z: zPoints,

                line: {
                    width: 0.2,
                    color: '#FAF9F6',
                }

            }]}
            layout = {layout}

            useResizeHandler={true}
            style={{ width: "100%", height: "100%" }}

            config={{ responsive: true }}


            

            /> 

            <h2 className= 'equations'> dx/dt = -y - z <br/> 
            dy/dt = x + ay <br/>
            dz/dt = b + z(x-c)
             </h2>

            <h2 className='equations'>a = 0.1 <br/>
             b = 0.1 <br/>
             c = 14
             </h2>
            
            <p className='description'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>


            <RangeSlider min={-50} max={50} value= {10} step={0.1} onValueChange={changeXParameter} ></RangeSlider>
            <RangeSlider min={-50} max={50} value= {0} step={0.1} onValueChange={changeYParameter} ></RangeSlider>
            <RangeSlider min={-50} max={50} value= {10} step={0.1} onValueChange={changeZParameter} ></RangeSlider>

            <button className = 'button'onClick={stopStartAnimation}>STOP / START animation</button>
        </div>
       
    )
}
export default Graph