import Plot from 'react-plotly.js';
import { useState, useEffect, useRef } from 'react';
import RangeSlider from "./RangeSlider.jsx";

//Data
function Graph (numPoints) {

    //numPoints = 100,000; width = 0.1
    //numPoints = 10k and with 0.2
    numPoints = 10000;

    const[diffX, setDiffX] = useState(0.1);
    const[diffY, setDiffY] = useState(0.1);
    const[diffZ, setDiffZ] = useState(0.1);

     
    let c1 = 15.6;
    let c2 = 1;
    let c3 = 28;
    let m0 = -1.143;
    let m1 = -0.714;
    let t = 0.01;


    const[xPoints,setXpoints] = useState([]);
    const[yPoints,setYpoints] = useState([]);
    const[zPoints,setZpoints] = useState([]);
    
    



    useEffect(() => {
        
        let x = diffX;
        let y = diffY;
        let z = diffZ;

         var fOfX = m1*x+(m0-m1)/2*(Math.abs((x+1)) - (Math.abs(x-1)));

        const arrayX = [];
        const arrayY = [];
        const arrayZ = [];







        for(let i = 0; i < numPoints; i++) {

            let xt = x + t * (c1 * (y-x-fOfX));
            let yt = y + t * (c2 * (x-y+z));
            let zt = z + t * (-c3 * y);

            x = xt;
            y = yt;
            z = zt;

            fOfX = m1*x+(m0-m1)/2*((Math.abs(x+1)) - (Math.abs(x-1)));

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
        title: {text: "Chua's circuit"}, 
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

            <h2 className= 'equations'> dx/dt = α(y - x - f(x)) <br/> 
            dy/dt = x - y - z <br/>
            dz/dt = -βy
             </h2>

            <h2 className='equations'> α = 15.6 <br/>
             β = 28 <br/> 
             m₀ = -1.143, m₁ = -0.714
             </h2>

            <p className='description'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>

            <RangeSlider min={-2} max={2} value= {0.1} step={0.1} onValueChange={changeXParameter} ></RangeSlider>
            <RangeSlider min={-2} max={2} value= {0.1} step={0.1} onValueChange={changeYParameter} ></RangeSlider>
            <RangeSlider min={-2} max={2} value= {0.1} step={0.1} onValueChange={changeZParameter} ></RangeSlider>

            
            <button className = 'button'onClick={stopStartAnimation}>STOP / START animation</button>
        </div>
       
    )
}
export default Graph