import Lorenz from './Lorenz.jsx'
import Rossler from './Rossler.jsx'
import Chua from './Chua.jsx'
import Neuron from './Neuron.jsx'



function App() {

    return(

        
        <>  
            <h1 className = 'title'>DIS(ORDER)</h1>
            <div className = 'container'>
                <Lorenz/>
                <Rossler/>
                <Chua/>
                <Neuron/>
                 
            </div>
            
            
            
        

        </>
        
     

    );
  
  
}

export default App