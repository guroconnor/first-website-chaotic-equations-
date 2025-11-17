import Plot from 'react-plotly.js';
import { useState, useEffect, useRef } from 'react';
import RangeSlider from "./RangeSlider.jsx";



function Graph (numPoints) {

    //numPoints = 100,000; width = 0.1
    //numPoints = 10k and with 0.2
    numPoints = 10000;


    let a = 1;
    let b = 3;
    let c = 1;
    let d = 5;
    let s = 4;
    let xR = -8/5
    let r = 0.001;
    let t = 0.01;

    const[diffX, setDiffX] = useState(0.1);
    const[diffY, setDiffY] = useState(0.1);
    const[diffZ, setDiffZ] = useState(0.1);
    // -10 <= i <= 10
    const[I, setI] = useState(9);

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



            let xt = x + t * (y + (-a * (x**3)) + (b * (x**2)) - z + I);
            let yt = y + t * ((c - (d * (x**2))) - y);
            let zt = z + t * (r * (s * (x-xR) - z));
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





    }, [diffX,diffY,diffZ,I]);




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

    function changeIParameter(userI) {
        setI(userI)
    }

    const layout = {
        autosize: true,
        //width: 650,
        //height: 500,
        title: {text: 'Hindmarsh–Rose Neuron Model'}, 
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
            <h2 className= 'equations'> dx/dt = y - ax³ + bx² - z + I <br/> 
            dy/dt = c - dx² - y <br/>
            dz/dt = r(s(x - xᵣ) - z)
             </h2>

            <h2 className='equations'> a = 1, b = 3, c = 1, d = 5 <br/>
             s = 4, r = 0.001  <br/>
             xᵣ = -1.6
             </h2>

            



            <p className='description'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
            

            <RangeSlider min={-13} max={13} value= {0.1} step={0.1} onValueChange={changeXParameter} ></RangeSlider>
            <RangeSlider min={-100} max={100} value= {0.1} step={0.1} onValueChange={changeYParameter} ></RangeSlider>
            <RangeSlider min={-10} max={10} value= {0.1} step={0.1} onValueChange={changeZParameter} ></RangeSlider>

            <RangeSlider min={-10} max={10} value= {9} step={0.1} onValueChange={changeIParameter} ></RangeSlider>

            <button className = 'button'onClick={stopStartAnimation}>STOP / START animation</button>

        </div>
       
    )
}
export default Graph