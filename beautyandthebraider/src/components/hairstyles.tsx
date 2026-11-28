import "./hairstyles.css"
import boho_Bob from "../assets/bohoBob.png";
import boho_knotless from "../assets/boho_knotless.png";
import halfSwitch_halfQw from "../assets/halfSwitch_halfQw.png"
import large_knotless from "../assets/large_knotless.png"
import miracle_knots from "../assets/miracle_knots.png"
import alicia_keys from "../assets/alicia_keys_stitch_braids.jpg"
import { Link } from "react-router"
import type { Hair } from "../App";
//import mirror_frame from "../assets/mirrorFrame.png"

type HairstylesProps = {
  setSelectedHairStyle: (hair: Hair) => void;
};

export function Hairstyles ({ setSelectedHairStyle }:HairstylesProps) {
  
  return (

    <div className="hairstyles-container">
      
      <div className="hairstyles-header">
        HAIRSTYLES
      </div>

      <div className="hairstyle-cards-grid">
        {
          hairstyle.map((hair) => (
            <div key={hair.id} className="hairstyle-cards">
              <div className="mirror-pic">
                <img src={hair.image} alt={hair.name} className="hair-image" />
              </div>
              <div className="hair-name">{hair.name}</div>
              <div className="hair-price">${hair.price}</div>
              <Link to="/booking">
                <button className="book-button" 
                  onClick={ 
                    ()=> setSelectedHairStyle(hair)
                  }
                >Book Now!
                </button>
              </Link>
            </div>
          ))
        }
      </div>

    </div>

  );
}
