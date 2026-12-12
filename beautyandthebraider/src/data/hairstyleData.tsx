import type { Hair } from "../App";

export const hairstyle: Hair[] = [
  { 
    id: 1, 
    name: "Boho Bob", 
    descr: 
    `
      Hair is included in the colors listed. 
      If you want a color that is not listed you will have to bring your own hair. 
      There is no price difference.
    `,
    categoryId: 1,
    price: 225, 
    duration: 270,
    questions: [
      {
        id: 1,
        question: "Select Size:",
        options: ["Smedium", "Medium", "Large"],
        priceAdjustments: {
          "Smedium": 40,
          "Medium": 15
        },
        timeAdjustments: {
          "Smedium": 150,
          "Medium": 90
        }
      },
      {
        id: 2,
        question: "Select Curl Pattern:",
        options: ["Body Wave Boho", "Deep Wave Boho", "Loose Wave Boho", "Water Wave Boho"],
        priceAdjustments: {
          "Body Wave Boho": 15
        }
      },
      {
        id: 3,
        question: "Select Color (Select Mixed Colors to see mixed color options):",
        options: ["Color 1", "Color 1B", "Color 2", "Color 4", "Color 27", "Color 30", "Color 350 (deep wave only)", "Colors 27/30/613 (deep or body wave only)", "Colors 4/27 Mixed (deep wave only)", "Colors 4/27/30 Blend (deep wave or body wave only)", "Colors 4/30 Mixed", "Mixed Color"]
      },
      {
        id: 4,
        question: "Extra bundles (optional):",
        options: ["1 Extra Boho Bundle", "2 Extra Boho Bundle"],
        priceAdjustments: {
          "1 Extra Boho Bundle": 70,
          "2 Extra Boho Bundle": 135
        },
        timeAdjustments: {
          "1 Extra Boho Bundle": 30,
          "2 Extra Boho Bundle": 30
        }
      }
    ]
  },
  { 
    id: 2, 
    name: "Boho Knotless", 
    descr: 
    `
      Hair is included in the colors listed. If you want a color that is not listed you will have to bring your own hair. 
      There is no price difference.
    `,
    categoryId: 1,
    price: 230,
    duration: 270,
    questions: [
      {
        id: 1,
        question: "Select Size:",
        options: ["Small", "Smedium", "Medium", "Large"],
        priceAdjustments: {
          "Small": 120,
          "Smedium": 55,
          "Medium": 20
        },
        timeAdjustments: {
          "Small": 180,
          "Smedium": 90,
          "Medium": 30
        }
      },
      {
        id: 2,
        question: "Select Length:",
        options: ["Mid-Back (default Length)", "Waist Length", "Butt Length", "Thigh Length", "Knee Length"],
        priceAdjustments: {
          "Waist Length": 25,
          "Butt Length": 40,
          "Thigh Length": 80,
          "Knee Length": 130
        },
        timeAdjustments: {
          "Waist Length": 45,
          "Butt Length": 60,
          "Thigh Length": 120,
          "Knee Length": 180
        }
      },
      {
        id: 3,
        question: "Select Curl Pattern:",
        options: ["Body Wave Boho", "Deep Wave Boho", "Loose Wave Boho", "Water Wave Boho", "Wet And Wavy Boho (Colors 1B And 4)"],
        priceAdjustments: {
          "Body Wave Boho": 15
        }
      },
      {
        id: 4,
        question: "Select Color (Select Mixed Colors to see mixed color options):",
        options: ["Color 1", "Color 1B", "Color 2", "Color 4", "Color 27", "Color 30", "Color 350 (deep wave only)", "Colors 27/30/613 (deep or body wave only)", "Colors 4/27 Mixed (deep wave only)", "Colors 4/27/30 Blend (deep wave or body wave only)", "Colors 4/30 Mixed", "Mixed Color"]
      },
      {
        id: 5,
        question: "Curly Ends (Optional):",
        options: ["Curly Ends", "French Curls", "None"],
        priceAdjustments: {
          "Curly Ends": 5,
          "French Curls": 35
        },
        timeAdjustments: {
          "Curly Ends": 10
        }
      },
      {
        id: 6,
        question: "Extra bundles (optional):",
        options: ["1 Extra Boho Bundle", "2 Extra Boho Bundle"],
        priceAdjustments: {
          "1 Extra Boho Bundle": 70,
          "2 Extra Boho Bundle": 135
        },
        timeAdjustments: {
          "1 Extra Boho Bundle": 30,
          "2 Extra Boho Bundle": 30
        }
      }
    ]
  },
  { 
    id: 3, 
    name: "Miracle Knotless", 
    descr:  
    `
      Hair is not included for this style.
      You'll need to provide at least 3 bundles of feather crochet hair for a full look.
      The default size is medium, please select add-ons if you would like smaller parts.

      *NO Braiding Hair Is Used For This Style*
      - Your natural hair will be braided with Human Hair bundles braided in.
    `,
    categoryId: 1, 
    price: 145,
    duration: 270,
    questions: [
      {
        id: 1,
        question: "Select Size:",
        options: ["Small", "Smedium", "Medium"],
        priceAdjustments: {
          "Small": 80,
          "Smedium": 40
        },
        timeAdjustments: {
          "Small": 60,
          "Smedium": 30
        }
      }
    ]
  },
  { 
    id: 4, 
    name: "Bora Bora Knotless",
    descr: `Hair is included in the colors listed. The sizing for this style is Smedium`, 
    categoryId: 1,
    price: 575,
    duration: 480,
    questions: [
      {
        id: 1,
        question: "Select Size:",
        options: ["Smedium"]
      },
      {
        id: 2,
        question: "Select Length:",
        options: ["Mid-Back (default Length)", "Waist Length", "Butt Length", "Thigh Length", "Knee Length"],
        priceAdjustments: {
          "Waist Length": 25,
          "Butt Length": 40,
          "Thigh Length": 80,
          "Knee Length": 130
        },
        timeAdjustments: {
          "Waist Length": 45,
          "Butt Length": 60,
          "Thigh Length": 120,
          "Knee Length": 180
        }
      },
      {
        id: 3,
        question: "Select Curl Pattern:",
        options: ["Body Wave Boho", "Deep Wave Boho", "Loose Wave Boho", "Water Wave Boho"],
        priceAdjustments: {
          "Body Wave Boho": 15
        }
      },
      {
        id: 4,
        question: "Select Color (Select Mixed Colors to see mixed color options):",
        options: ["Color 1", "Color 1B", "Color 2", "Color 4", "Color 27", "Color 30", "Color 350 (deep wave only)", "Colors 4/27 Mixed (deep wave only)", "Colors 4/27/30 Blend (deep wave or body wave only)", "Colors 4/30 Mixed", "Mixed Color"]
      },
      {
        id: 5,
        question: "Curly Ends (Optional):",
        options: ["Curly Ends", "None"],
        priceAdjustments: {
          "Curly Ends": 5
        },
        timeAdjustments: {
          "Curly Ends": 10
        }
      }
    ]
  },
  { 
    id: 5, 
    name: "Knotless", 
    descr: 
    `
      Hair is included in the colors listed. If you want a color that is not listed you will have to bring your own hair. 
      There is no price difference.
    `,
    categoryId: 2,
    price: 180,
    duration: 300,
    questions: [
      {
        id: 1,
        question: "Select Size:",
        options: ["Small", "Smedium", "Medium", "Large"],
        priceAdjustments: {
          "Small": 130,
          "Smedium": 60,
          "Medium": 35
        },
        timeAdjustments: {
          "Small": 180,
          "Smedium": 60,
          "Medium": 60
        }
      },
      {
        id: 2,
        question: "Select Length:",
        options: ["Mid-Back (default Length)", "Waist Length", "Butt Length", "Thigh Length", "Knee Length"],
        priceAdjustments: {
          "Waist Length": 25,
          "Butt Length": 40,
          "Thigh Length": 80,
          "Knee Length": 130
        },
        timeAdjustments: {
          "Waist Length": 45,
          "Butt Length": 60,
          "Thigh Length": 120,
          "Knee Length": 180
        }
      },
      {
        id: 3,
        question: "Select Color (Select Mixed Colors to see mixed color options):",
        options: ["Color 1", "Color 1B", "Color 2", "Color 4", "Color 27", "Color 30", "Colors 27/30/613 (deep or body wave only)", "Colors 4/27/30 Blend", "Colors 4/30 Mixed", "Mixed Color"]
      },
      {
        id: 4,
        question: "Curly Ends (Optional):",
        options: ["Curly Ends", "None"],
        priceAdjustments: {
          "Curly Ends": 5
        },
        timeAdjustments: {
          "Curly Ends": 10
        }
      },
      {
        id: 5,
        question: "Extra bundles (optional):",
        options: ["1 Extra Boho Bundle"],
        priceAdjustments: {
          "1 Extra Boho Bundle": 70
        },
        timeAdjustments: {
          "1 Extra Boho Bundle": 30
        }
      }
    ]
   },
  { 
    id: 6, 
    name: "Short Knotless w/ Beads", 
    descr: 
    `
      Hair is included in the colors listed. If you want a color that is not listed you will have to bring your own hair. 
      There is no price difference.
      You must bring the beads of your choice for this style, 3 Large Packs.
    `,
    categoryId: 2,
    price: 200,
    duration: 360,
    questions: [
      {
        id: 1,
        question: "Select Color (Select Mixed Colors to see mixed color options):",
        options: ["Color 1", "Color 1B", "Color 2", "Color 4", "Color 27", "Color 30", "Colors 27/30/613 (deep or body wave only)", "Colors 4/27/30 Blend", "Colors 4/30 Mixed", "Mixed Color"]
      },
      {
        id: 2,
        question: "Extra bundles (optional):",
        options: ["1 Extra Boho Bundle"],
        priceAdjustments: {
          "1 Extra Boho Bundle": 70
        },
        timeAdjustments: {
          "1 Extra Boho Bundle": 30
        }
      }
    ]
   },
  { 
    id: 7, 
    name: "Small Alicia Keys w/ Designs", 
    descr: 
    `
      Hair is included in the colors listed. If you want a color that is not listed you will have to bring your own hair. 
      There is no price difference.
    `,
    categoryId: 3,
    price: 235,
    duration: 450,
    questions: [
      {
        id: 1,
        question: "Select Length:",
        options: ["Mid-Back (default Length)", "Waist Length", "Butt Length", "Thigh Length", "Knee Length"],
        priceAdjustments: {
          "Waist Length": 25,
          "Butt Length": 35,
          "Thigh Length": 45,
          "Knee Length": 65
        },
        timeAdjustments: {
          "Waist Length": 45,
          "Knee Length": 30
        }
      },
      {
        id: 2,
        question: "Would you like Boho?",
        options: ["Yes", "No"],
        priceAdjustments: {
          "Yes": 35
        },
        timeAdjustments: {
          "Yes": 30
        }
      },
      {
        id: 3,
        question: "Select Curl Pattern:",
        options: ["Body Wave Boho", "Deep Wave Boho", "Loose Wave Boho", "Water Wave Boho", "Wet And Wavy Boho (Colors 1B And 4)"],
        priceAdjustments: {
          "Body Wave Boho": 15
        }
      },
      {
        id: 4,
        question: "Select Color (Select Mixed Colors to see mixed color options):",
        options: ["Color 1", "Color 1B", "Color 2", "Color 4", "Color 27", "Color 30", "Colors 27/30/613 (deep or body wave only)", "Colors 4/27/30 Blend", "Colors 4/30 Mixed", "Mixed Color"]
      },
      {
        id: 5,
        question: "Curly Ends (Optional):",
        options: ["Curly Ends", "None"],
        priceAdjustments: {
          "Curly Ends": 5
        },
        timeAdjustments: {
          "Curly Ends": 10
        }
      },
      {
        id: 6,
        question: "Extra bundles (optional):",
        options: ["1 Extra Boho Bundle"],
        priceAdjustments: {
          "1 Extra Boho Bundle": 70
        },
        timeAdjustments: {
          "1 Extra Boho Bundle": 30
        }
      }
    ]
   },
  { 
    id: 8, 
    name: "10-12 Stitch Braids", 
    descr: 
    `
      Hair is included in the colors listed. If you want a color that is not listed you will have to bring your own hair. 
      There is no price difference.
    `,
    categoryId: 3,
    price: 155,
    duration: 270,
    questions: [
      {
        id: 1,
        question: "Select Length:",
        options: ["Mid-Back (default Length)", "Waist Length", "Butt Length", "Thigh Length", "Knee Length"],
        priceAdjustments: {
          "Waist Length": 25,
          "Butt Length": 35,
          "Thigh Length": 45,
          "Knee Length": 65
        },
        timeAdjustments: {
          "Waist Length": 45,
          "Knee Length": 30
        }
      },
      {
        id: 2,
        question: "Would you like Boho?",
        options: ["Yes", "No"],
        priceAdjustments: {
          "Yes": 35
        },
        timeAdjustments: {
          "Yes": 30
        }
      },
      {
        id: 3,
        question: "Select Curl Pattern:",
        options: ["Body Wave Boho", "Deep Wave Boho", "Loose Wave Boho", "Water Wave Boho", "Wet And Wavy Boho (Colors 1B And 4)"],
        priceAdjustments: {
          "Body Wave Boho": 15
        }
      },
      {
        id: 4,
        question: "Select Color (Select Mixed Colors to see mixed color options):",
        options: ["Color 1", "Color 1B", "Color 2", "Color 4", "Color 27", "Color 30", "Colors 27/30/613 (deep or body wave only)", "Colors 4/27/30 Blend", "Colors 4/30 Mixed", "Mixed Color"]
      },
      {
        id: 5,
        question: "Curly Ends (Optional):",
        options: ["Curly Ends", "Barrel Ends", "None"],
        priceAdjustments: {
          "Curly Ends": 5,
          "Barrel Ends": 15
        },
        timeAdjustments: {
          "Curly Ends": 10,
          "Barrel Ends": 20
        }
      },
      {
        id: 6,
        question: "Would you like beads?",
        options: ["Yes", "No"],
        priceAdjustments: {
          "Yes": 10
        },
        timeAdjustments: {
          "Yes": 20
        }
      },
      {
        id: 7,
        question: "Would you like designs?",
        options: ["Yes", "No"],
        priceAdjustments: {
          "Yes": 15
        },
        timeAdjustments: {
          "Yes": 60
        }
      },
      {
        id: 8,
        question: "Extra bundles (optional):",
        options: ["1 Extra Boho Bundle"],
        priceAdjustments: {
          "1 Extra Boho Bundle": 70
        },
        timeAdjustments: {
          "1 Extra Boho Bundle": 30
        }
      }
    ]
   },
  { 
    id: 9, 
    name: "8 Stitch Braids", 
    descr: 
    `
      Hair is included in the colors listed. If you want a color that is not listed you will have to bring your own hair. 
      There is no price difference.
    `,
    categoryId: 3,
    price: 120,
    duration: 240,
    questions: [
      {
        id: 1,
        question: "Select Length:",
        options: ["Mid-Back (default Length)", "Waist Length", "Butt Length", "Thigh Length", "Knee Length"],
        priceAdjustments: {
          "Waist Length": 25,
          "Butt Length": 35,
          "Thigh Length": 45,
          "Knee Length": 65
        },
        timeAdjustments: {
          "Waist Length": 45,
          "Knee Length": 30
        }
      },
      {
        id: 2,
        question: "Would you like Boho?",
        options: ["Yes", "No"],
        priceAdjustments: {
          "Yes": 35
        },
        timeAdjustments: {
          "Yes": 30
        }
      },
      {
        id: 3,
        question: "Select Curl Pattern:",
        options: ["Body Wave Boho", "Deep Wave Boho", "Loose Wave Boho", "Water Wave Boho", "Wet And Wavy Boho (Colors 1B And 4)"],
        priceAdjustments: {
          "Body Wave Boho": 15
        }
      },
      {
        id: 4,
        question: "Select Color (Select Mixed Colors to see mixed color options):",
        options: ["Color 1", "Color 1B", "Color 2", "Color 4", "Color 27", "Color 30", "Colors 4/27/30 Blend", "Colors 4/30 Mixed", "Mixed Color"]
      },
      {
        id: 5,
        question: "Curly Ends (Optional):",
        options: ["Curly Ends", "Barrel Ends", "None"],
        priceAdjustments: {
          "Curly Ends": 5,
          "Barrel Ends": 15
        },
        timeAdjustments: {
          "Curly Ends": 10,
          "Barrel Ends": 20
        }
      },
      {
        id: 6,
        question: "Would you like beads?",
        options: ["Yes", "No"],
        priceAdjustments: {
          "Yes": 10
        },
        timeAdjustments: {
          "Yes": 20
        }
      },
      {
        id: 7,
        question: "Would you like designs?",
        options: ["Yes", "No"],
        priceAdjustments: {
          "Yes": 15
        },
        timeAdjustments: {
          "Yes": 60
        }
      }
    ]
   },
  { 
    id: 10, 
    name: "Zig-Zag Stitch Braids", 
    descr: 
    `
      Hair is included in the colors listed. If you want a color that is not listed you will have to bring your own hair. 
      There is no price difference.
    `,
    categoryId: 3,
    price: 210,
    duration: 300,
    questions: [
      {
        id: 1,
        question: "Select Size:",
        options: ["Small", "Regular"],
        priceAdjustments: {
          "Small": 50
        },
        timeAdjustments: {
          "Small": 90
        }
      },
      {
        id: 2,
        question: "Select Length:",
        options: ["Mid-Back (default Length)", "Waist Length", "Butt Length", "Thigh Length", "Knee Length"],
        priceAdjustments: {
          "Waist Length": 25,
          "Butt Length": 35,
          "Thigh Length": 45,
          "Knee Length": 65
        },
        timeAdjustments: {
          "Waist Length": 45,
          "Knee Length": 30
        }
      },
      {
        id: 3,
        question: "Would you like Boho?",
        options: ["Yes", "No"],
        priceAdjustments: {
          "Yes": 35
        },
        timeAdjustments: {
          "Yes": 30
        }
      },
      {
        id: 4,
        question: "Select Curl Pattern:",
        options: ["Body Wave Boho", "Deep Wave Boho", "Loose Wave Boho", "Water Wave Boho", "Wet And Wavy Boho (Colors 1B And 4)"],
        priceAdjustments: {
          "Body Wave Boho": 15
        }
      },
      {
        id: 5,
        question: "Select Color (Select Mixed Colors to see mixed color options):",
        options: ["Color 1", "Color 1B", "Color 2", "Color 4", "Color 27", "Color 30", "Colors 4/30 Mixed", "Colors 4/27/30 Blend (Small only)", "Mixed Color"]
      },
      {
        id: 6,
        question: "Curly Ends (Optional):",
        options: ["Curly Ends", "None"],
        priceAdjustments: {
          "Curly Ends": 5
        },
        timeAdjustments: {
          "Curly Ends": 10
        }
      },
      {
        id: 7,
        question: "Extra bundles (optional):",
        options: ["1 Extra Boho Bundle"],
        priceAdjustments: {
          "1 Extra Boho Bundle": 70
        },
        timeAdjustments: {
          "1 Extra Boho Bundle": 30
        }
      },
      {
        id: 8,
        question: "Would you like beads?",
        options: ["Yes", "No"],
        priceAdjustments: {
          "Yes": 10
        },
        timeAdjustments: {
          "Yes": 20
        }
      }
    ]
   },
  { 
    id: 11, 
    name: "Half Head Stitch Braids", 
    descr: "This style includes the stitch braid design of your choice at the top with your natural hair & a braid down in the back.",
    categoryId: 3,
    price: 85,
    duration: 120,
    questions: [
      {
        id: 1,
        question: "Add Braiding Hair (to the top)?",
        options: ["Yes", "No"],
        priceAdjustments: {
          "Yes": 15
        }
      },
      {
        id: 2,
        question: "Would you like small designs?",
        options: ["Yes", "No"],
        priceAdjustments: {
          "Yes": 15
        },
        timeAdjustments: {
          "Yes": 15
        }
      }
    ]
   },
  { 
    id: 12,
    name: "4 Braids + Quick-weave",
    descr: "Hair is not included for this style. You'll need to bring 3 bundles for the QW in the back.", 
    categoryId: 3,
    price: 125,
    duration: 165,
    questions: [
      {
        id: 1,
        question: "Add Braiding Hair (to the top)?",
        options: ["Yes", "No"],
        priceAdjustments: {
          "Yes": 15
        }
      },
      {
        id: 2,
        question: "Select Color:",
        options: ["Color 1", "Color 1B", "Color 2", "Color 27", "Color 30", "Color 4"]
      },
      {
        id: 3,
        question: "Curly Ends (Optional):",
        options: ["Curly Ends", "None"],
        priceAdjustments: {
          "Curly Ends": 5
        },
        timeAdjustments: {
          "Curly Ends": 10
        }
      },
      {
        id: 4,
        question: "Would you like a Flip-Over Design?",
        options: ["Yes", "No"],
        priceAdjustments: {
          "Yes": 30
        },
        timeAdjustments: {
          "Yes": 60
        }
      }
    ]
   },
  { 
    id: 13, 
    name: "Half Stitch, Half Quick Weave", 
    descr: 
    `
      Bundles are not included for this style.
      You'll need to bring 3 bundles of your choice for the QW in the back
    `,
    categoryId: 4,
    price: 170,
    duration: 330,
    questions: [
      {
        id: 1,
        question: "Add Braiding Hair (to the top)?",
        options: ["Yes", "No"],
        priceAdjustments: {
          "Yes": 15
        }
      },
      {
        id: 2,
        question: "Select Color:",
        options: ["Color 1", "Color 1B", "Color 2", "Color 27", "Color 30", "Color 4"]
      },
      {
        id: 3,
        question: "Curly Ends (Optional):",
        options: ["Curly Ends", "None"],
        priceAdjustments: {
          "Curly Ends": 5
        },
        timeAdjustments: {
          "Curly Ends": 10
        }
      },
      {
        id: 4,
        question: "Would you like a Flip-Over Design?",
        options: ["Yes", "No"],
        priceAdjustments: {
          "Yes": 30
        },
        timeAdjustments: {
          "Yes": 60
        }
      }
    ]
   },
  { 
    id: 14, 
    name: "Tribal Braids", 
    descr: 
    `
      Hair is included in the colors listed. If you want a color that is not listed you will have to bring your own hair. 
      There is no price difference.
    `,
    categoryId: 4,
    price:255,
    duration: 420,
    questions: [
      {
        id: 1,
        question: "Select Length:",
        options: ["Mid-Back (default Length)", "Waist Length", "Butt Length", "Thigh Length", "Knee Length"],
        priceAdjustments: {
          "Waist Length": 25,
          "Butt Length": 40,
          "Thigh Length": 80,
          "Knee Length": 130
        },
        timeAdjustments: {
          "Waist Length": 45,
          "Butt Length": 60,
          "Thigh Length": 120,
          "Knee Length": 180
        }
      },
      {
        id: 2,
        question: "Would you like Boho?",
        options: ["Yes", "No"],
        timeAdjustments: {
          "Yes": 30
        }
      },
      {
        id: 3,
        question: "Select Curl Pattern:",
        options: ["Body Wave Boho", "Deep Wave Boho", "Loose Wave Boho", "Water Wave Boho", "Wet And Wavy Boho (Colors 1B And 4)"],
        priceAdjustments: {
          "Body Wave Boho": 15
        }
      },
      {
        id: 4,
        question: "Select Color (Select Mixed Colors to see mixed color options):",
        options: ["Color 1", "Color 1B", "Color 2", "Color 4", "Color 27", "Color 30", "Colors 27/30/613 (deep or body wave only)", "Colors 4/27/30 Blend", "Colors 4/30 Mixed", "Mixed Color"]
      },
      {
        id: 5,
        question: "Curly Ends (Optional):",
        options: ["Curly Ends", "Barrel Ends", "None"],
        priceAdjustments: {
          "Curly Ends": 5,
          "Barrel Ends": 15
        },
        timeAdjustments: {
          "Curly Ends": 10,
          "Barrel Ends": 20
        }
      },
      {
        id: 6,
        question: "Extra bundles (optional):",
        options: ["1 Extra Boho Bundle", "2 Extra Boho Bundle"],
        priceAdjustments: {
          "1 Extra Boho Bundle": 70,
          "2 Extra Boho Bundle": 135
        },
        timeAdjustments: {
          "1 Extra Boho Bundle": 30,
          "2 Extra Boho Bundle": 30
        }
      },
      {
        id: 7,
        question: "Would you like beads?",
        options: ["Yes", "No"],
        priceAdjustments: {
          "Yes": 10
        },
        timeAdjustments: {
          "Yes": 20
        }
      },
      {
        id: 8,
        question: "Would you like a Flip-Over Design?",
        options: ["Yes", "No"],
        priceAdjustments: {
          "Yes": 30
        },
        timeAdjustments: {
          "Yes": 60
        }
      }
    ]
   },
  { 
    id: 15, 
    name: "Slick Ponytail", 
    descr: 
    `
      Hair is not included for this style.
      You'll need 2 bundles of Organique or the bundles of your choice.
    `,
    categoryId: 5,
    price: 85,
    duration: 180,
    questions: []
   },
  { 
    id: 16, 
    name: "Half Up Half Down", 
    descr:
    `
      Hair is not included for this style.
      You'll need 3-4 bundles of Organique or the bundles of your choice.
    `,
    categoryId: 5,
    price: 100,
    duration: 240,
    questions: []
   },
  { 
    id: 17, 
    name: "Medium Parts",
    descr: "", 
    categoryId: 6,
    price: 70,
    duration: 120,
    questions: []
   },
  { 
    id: 18, 
    name: "SMedium Parts", 
    descr: "hey",
    categoryId: 6,
    price: 85,
    duration: 165,
    questions: []
   },
  { 
    id: 19, 
    name: "Small Parts", 
    descr: "hey",
    categoryId: 6,
    price: 100,
    duration: 210,
    questions: []
   },
  { 
    id: 20, 
    name: "Natural Mini Braids", 
    descr: 
    `
      This protective style is done using your natural hair with NO braiding hair added. This style is great for clients who want a lightweight, soft, versatile look with no additional hair added.
    `,
    categoryId: 7,
    price: 150,
    duration: 300,
    questions: []
   },
  { 
    id: 21, 
    name: "Natural Mini Twists",
    descr: 
    `
      This protective style is done using your natural hair with NO braiding hair added. This style is great for clients who want a lightweight, soft, versatile look with no additional hair added.
    `, 
    categoryId: 7,
    price: 150,
    duration: 300,
    questions: []
   },
  { 
    id: 22, 
    name: "Kids Knotless", 
    descr: "hey",
    categoryId: 7, 
    price: 90,
    duration: 210,
    questions: [
      {
        id: 1,
        question: "Select Size:",
        options: ["Smedium", "Medium"],
        priceAdjustments: {
          "Smedium": 10
        },
        timeAdjustments: {
          "Smedium": 30
        }
      },
      {
        id: 2,
        question: "Would you like beads?",
        options: ["Yes", "No"],
        priceAdjustments: {
          "Yes": 10
        },
        timeAdjustments: {
          "Yes": 20
        }
      },
      {
        id: 3,
        question: "Would you like braiding hair added?",
        options: ["Yes", "No"],
        priceAdjustments: {
          "Yes": 30
        },
        timeAdjustments: {
          "Yes": 20
        }
      },
      {
        id: 4,
        question: "Would you like human hair Boho?",
        options: ["Yes", "No"],
        priceAdjustments: {
          "Yes": 25
        },
        timeAdjustments: {
          "Yes": 15
        }
      }
    ]
   },
  { 
    id: 23, 
    name: "Kids Fulani Braids", 
    descr: "hey",
    categoryId: 7,
    price: 100,
    duration: 270,
    questions: [
      {
        id: 1,
        question: "Would you like beads?",
        options: ["Yes", "No"],
        priceAdjustments: {
          "Yes": 10
        },
        timeAdjustments: {
          "Yes": 20
        }
      },
      {
        id: 2,
        question: "Would you like braiding hair added?",
        options: ["Yes", "No"],
        priceAdjustments: {
          "Yes": 30
        },
        timeAdjustments: {
          "Yes": 20
        }
      },
      {
        id: 3,
        question: "Would you like human hair Boho?",
        options: ["Yes", "No"],
        priceAdjustments: {
          "Yes": 25
        },
        timeAdjustments: {
          "Yes": 15
        }
      }
    ]
   },
  { 
    id: 24, 
    name: "Kids Braided Ponytail", 
    descr: "hey",
    categoryId: 7,
    price: 60,
    duration: 180,
    questions: [
      {
        id: 1,
        question: "Would you like beads?",
        options: ["Yes", "No"],
        priceAdjustments: {
          "Yes": 10
        },
        timeAdjustments: {
          "Yes": 20
        }
      },
      {
        id: 2,
        question: "Would you like braiding hair added?",
        options: ["Yes", "No"],
        priceAdjustments: {
          "Yes": 30
        },
        timeAdjustments: {
          "Yes": 20
        }
      },
      {
        id: 3,
        question: "Would you like human hair Boho?",
        options: ["Yes", "No"],
        priceAdjustments: {
          "Yes": 25
        },
        timeAdjustments: {
          "Yes": 15
        }
      }
    ]
  },
  { 
    id: 25, 
    name: "Kids Stitch Braids", 
    descr: "hey",
    categoryId: 7,
    price: 60,
    duration: 180,
    questions: [
      {
        id: 1,
        question: "Would you like beads?",
        options: ["Yes", "No"],
        priceAdjustments: {
          "Yes": 10
        },
        timeAdjustments: {
          "Yes": 20
        }
      },
      {
        id: 2,
        question: "Would you like braiding hair added?",
        options: ["Yes", "No"],
        priceAdjustments: {
          "Yes": 30
        },
        timeAdjustments: {
          "Yes": 20
        }
      },
      {
        id: 3,
        question: "Would you like human hair Boho?",
        options: ["Yes", "No"],
        priceAdjustments: {
          "Yes": 25
        },
        timeAdjustments: {
          "Yes": 15
        }
      },
      {
        id: 4,
        question: "Would you like designs?",
        options: ["Yes", "No"],
        priceAdjustments: {
          "Yes": 15
        },
        timeAdjustments: {
          "Yes": 20
        }
      }
    ]
  },
  { 
    id: 26, 
    name: "Kids Two Braided Ponytails", 
    descr: "hey",
    categoryId: 7,
    price: 80,
    duration: 240,
    questions: []
   },
  { 
    id: 27, 
    name: "Kids Natural Two Strand Twists", 
    descr: "hey",
    categoryId: 7,
    price: 75,
    duration: 210,
    questions: []
  }
]