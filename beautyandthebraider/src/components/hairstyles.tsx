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
 
  const hairstyle: Hair[] = [
    {
      id: 1,
      image: boho_Bob,
      name:"Boho Bob",
      price: 100 ,
      questions: [
        {
          id: 1,
          question: "Size",
          options: ["Small","Smedium","Medium","Large"]
        },
        {
          id: 2,
          question: "Boho Type",
          options: ["Deep Wave","Loose Wave","Water Wave","Body Wave (+ $15.00)"]
        },
        {
          id: 3,
          question: "Color",
          options: [ "1", "1B", "2", "4", "27", "30", "350 (Deep wave only)" ]
        },
        {
          id: 4,
          question: "Pre-Mixed Color",
          options: [ "4/27/30 (Deep or Body Wave Only)","27/30/613 (Deep or Body Wave Only)", "4/27 (Deep Wave Only)", "4/30" ]
        }
      ]
    },
    {
      id: 2,
      image: boho_knotless,
      name:"Boho Knotless",
      price: 100,
      questions: [
        {
          id: 1,
          question: "Size",
          options: ["Small","Smedium","Medium","Large"]
        }
      ]
    },
    {
      id: 3,
      image: miracle_knots,
      name:"Miracle Knots",
      price: 100,
      questions: [
        {
          id: 1,
          question: "Size",
          options: ["Small","Smedium","Medium","Large"]
        }
      ]
    },
    {
      id: 4,
      image: alicia_keys,
      name:"Alicia Keys Stitch Braids",
      price: 100, 
      questions: [
        {
          id: 1,
          question: "Size",
          options: ["Small","Smedium","Medium","Large"]
        }
      ]
    },
    {
      id: 5,
      image: halfSwitch_halfQw,
      name:"Half Switch - Half QW",
      price: 100,
      questions: [
        {
          id: 1,
          question: "Size",
          options: ["Small","Smedium","Medium","Large"]
        }
      ]
    }

  ]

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
