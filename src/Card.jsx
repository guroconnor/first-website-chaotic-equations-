 import rp from './assets/rp.jpg'

 function Card(){
    return(
        <div className="card">
            <img className="card-image" src = {rp} alt = "profile picture" ></img>
            <h2 className="card-title">Rhianna Bermas</h2>
            <p className="card-text"> I play guitar </p>
        </div>


    );

 }

 export default Card