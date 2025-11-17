import Plot from 'react-plotly.js';
import { useState, useEffect, useRef } from 'react';
import RangeSlider from "./RangeSlider.jsx";

function Graph (numPoints) {


    numPoints = 10000;

    
    
    let a = 10;
    let b = 28;
    let c = 8/3;
    let t = 0.01;

    const[diffX, setDiffX] = useState(0.1);
    const[diffY, setDiffY] = useState(0);
    const[diffZ, setDiffZ] = useState(0);


    // viewing coordinates 
    const [newX,setNewX] = useState(1);
    const [newY,setNewY] = useState(-1.5);

    const[xPoints,setXpoints] = useState([]);
    const[yPoints,setYpoints] = useState([]);
    const[zPoints,setZpoints] = useState([]);

    useEffect(() =>  {

        let x = diffX;
        let y = diffY;
        let z = diffZ;

        const arrayX = [];
        const arrayY = [];
        const arrayZ = [];

    
        for(let i = 0; i < numPoints; i++) {

            let xt = x + t * a * (y - x);
            let yt = y + t * (x * (b - z) - y);
            let zt = z + t * (x * y - c * z);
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




        


        }, [diffX,diffY,diffZ]); //dependency array: Whenever these values update the component rerenders

    


    let viewX = 1, viewY = -1.5, xc = 0, yc = 0;

    function rotate () {
        if(isRotating.current){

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
        title: {text: 'Lorenz attractor'}, 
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

            




            <h2 className= 'equations'> dx/dt = σ(y - x) <br/> 
            dy/dt = x(ρ - z) - y <br/>
            dz/dt = xy - βz
             </h2>

            <h2 className='equations'> σ = 10 <br/>
             ρ = 28 <br/>
             β = 8/3
             </h2>
           

            
            



           

            <p className='description'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>

            <RangeSlider min={-50} max={50} value= {0.1} step={0.1} onValueChange={changeXParameter} ></RangeSlider>
            <RangeSlider min={-50} max={50} value= {0} step={0.1} onValueChange={changeYParameter} ></RangeSlider>
            <RangeSlider min={-50} max={50} value= {0} step={0.1} onValueChange={changeZParameter} ></RangeSlider>

            <button className = 'button'onClick={stopStartAnimation}>STOP / START animation</button>

            
        </div>

       
    )
}
export default Graph

