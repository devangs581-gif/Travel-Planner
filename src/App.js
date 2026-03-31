import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import data from './data';
import Tours from './Components/Tours';
function App() {
  //Take data from data.js file into the tours . useState hook is used because we click on not intrested then we need to remove card or remove that card data from tour
  const [tours,setTours]=useState(data);
  
  //If we Click on Not interested button then we update the tours 
  function removeTour(id){
      const newTours=tours.filter(tour=>tour.id!==id);
      setTours(newTours);
  }
//If someone click on all Not interested button then we need to display new interface
  if(tours.length===0){
    return(
      <div className='refresh'>
         <h1>No Tours Left</h1>
          {/* Update or Reset the data or we insert all data into tour */}
         <button className='refreshBtn' onClick={()=>setTours(data)}>Refresh</button>
      </div>
    );
  }

  return (
    <div className="App ">
      <h1 className='heading'>Plan With Devang</h1>
      <Tours tours={tours} removeTour={removeTour}></Tours>
    </div>
  );
}

export default App;
