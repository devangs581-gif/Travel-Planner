import Card from "./Card";
function Tours({tours,removeTour}){
    return(
        <div className="allTour">
            {/* Using map we send the entire data into the card */}
             {
                tours.map((tour)=>{
                return <Card key={tour.id} {...tour} removeTour={removeTour}></Card>
             })
             }
        </div>
    );

}
export default Tours;