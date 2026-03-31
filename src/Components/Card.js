import { useState } from "react";

function Card({id, name, info, image, price,removeTour}) {
    //We make readMore is Boolean and change 
    const [readMore,setRead]=useState(false);
    //If we click on readMore that Whole data need to display otherwise first 200 words
    const description=readMore?info:`${info.substring(0,200)}...`;

    //To change the value of readMore
    function readHandler(){
        setRead(!readMore);
    }
  return (
    <div className="card">
       {/* Image -DIV */}
       <img src={image} alt={name} className="photo"/>

       {/* Information -DIV */}
        <div className="information">
            {/* Price */}
            <p className="price">₹ {price}</p>

            {/* Place Name  */}
            <p className="placeName">{name}</p>

            {/* Description */}
            <div className="details">
                {description}
                {/* If readMore true then we need to display ShowLess */}
                <span className="readClass" onClick={readHandler}>{readMore?`... Show Less`:`Read More`}</span>
           </div>
        </div>

        {/* Button-Div */}
            <button className="interestBtn" onClick={()=>removeTour(id)}>Not Interested</button>
        
    </div>
  );
}
export default Card;
