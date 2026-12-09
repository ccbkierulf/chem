/** Questions for LG 3.3–3.6 · carbonyls (answer along). Swap this whole file for each new deck. */
var DECK = {"id": "lg3.3-3.6", "title": "LG 3.3–3.6 · carbonyls", "short": "carbonyls", "course": "Chem 3", "acts": {"1": "act 1 · reduction", "2": "act 2 · oxidation", "3": "act 3 · cyanohydrins", "4": "act 4 · tests"}};
var QUESTIONS = [
 {
  "id": "lg3.3-3.6:v1",
  "act": 1,
  "slide": "vote it out",
  "title": "Water as the solvent",
  "parts": [
   {
    "type": "choice",
    "label": "",
    "prompt": "Which reagent can you use with water as the solvent?",
    "options": [
     {
      "key": "A",
      "label": "NaBH₄"
     },
     {
      "key": "B",
      "label": "LiAlH₄"
     }
    ],
    "answer": "A",
    "explain": "NaBH₄ is mild enough to use in water or alcohol. LiAlH₄ reacts violently with water.",
    "id": "lg3.3-3.6:v1.1"
   }
  ],
  "note": ""
 },
 {
  "id": "lg3.3-3.6:ng1a",
  "act": 1,
  "slide": "let’s try this one · LG 3.3 NG1 (a)",
  "title": "2-methylpropanal + NaBH₄",
  "parts": [
   {
    "type": "structure",
    "label": "",
    "reagent": "NaBH₄, CH₃OH",
    "prompt": "Draw the product, or type its name.",
    "allowNone": false,
    "explain": "",
    "reactant": {
     "name": "2-methylpropanal",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -1.5,
        "chg": 0
       },
       {
        "el": "O",
        "x": 1.732,
        "y": 1.0,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 1,
        "b": 3,
        "o": 1
       },
       {
        "a": 2,
        "b": 4,
        "o": 2
       }
      ]
     }
    },
    "answer": {
     "name": "2-methylpropan-1-ol",
     "smiles": "CC(C)CO",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -1.5,
        "chg": 0
       },
       {
        "el": "O",
        "x": 1.732,
        "y": 1.0,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 1,
        "b": 3,
        "o": 1
       },
       {
        "a": 2,
        "b": 4,
        "o": 1
       }
      ]
     },
     "names": [
      "2-methylpropan-1-ol",
      "2-methyl-1-propanol",
      "isobutanol",
      "isobutyl alcohol"
     ]
    },
    "id": "lg3.3-3.6:ng1a.1"
   }
  ],
  "note": ""
 },
 {
  "id": "lg3.3-3.6:ng1b",
  "act": 1,
  "slide": "let’s try this one · LG 3.3 NG1 (b)",
  "title": "cyclopentanone + LiAlH₄",
  "parts": [
   {
    "type": "structure",
    "label": "",
    "reagent": "[1] LiAlH₄  [2] H₂O",
    "prompt": "Draw the product, or type its name.",
    "allowNone": false,
    "explain": "",
    "reactant": {
     "name": "cyclopentanone",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0.0,
        "y": -0.851,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.809,
        "y": -0.263,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.5,
        "y": 0.688,
        "chg": 0
       },
       {
        "el": "C",
        "x": -0.5,
        "y": 0.688,
        "chg": 0
       },
       {
        "el": "C",
        "x": -0.809,
        "y": -0.263,
        "chg": 0
       },
       {
        "el": "O",
        "x": 0.0,
        "y": -1.851,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 2,
        "b": 3,
        "o": 1
       },
       {
        "a": 3,
        "b": 4,
        "o": 1
       },
       {
        "a": 4,
        "b": 0,
        "o": 1
       },
       {
        "a": 0,
        "b": 5,
        "o": 2
       }
      ]
     }
    },
    "answer": {
     "name": "cyclopentanol",
     "smiles": "OC1CCCC1",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0.0,
        "y": -0.851,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.809,
        "y": -0.263,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.5,
        "y": 0.688,
        "chg": 0
       },
       {
        "el": "C",
        "x": -0.5,
        "y": 0.688,
        "chg": 0
       },
       {
        "el": "C",
        "x": -0.809,
        "y": -0.263,
        "chg": 0
       },
       {
        "el": "O",
        "x": 0.0,
        "y": -1.851,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 2,
        "b": 3,
        "o": 1
       },
       {
        "a": 3,
        "b": 4,
        "o": 1
       },
       {
        "a": 4,
        "b": 0,
        "o": 1
       },
       {
        "a": 0,
        "b": 5,
        "o": 1
       }
      ]
     },
     "names": [
      "cyclopentanol"
     ]
    },
    "id": "lg3.3-3.6:ng1b.1"
   }
  ],
  "note": ""
 },
 {
  "id": "lg3.3-3.6:try1",
  "act": 1,
  "slide": "predict the product",
  "title": "Predict the alcohol",
  "parts": [
   {
    "type": "structure",
    "label": "(a)",
    "reagent": "NaBH₄, CH₃OH",
    "prompt": "Draw the product, or type its name.",
    "allowNone": false,
    "explain": "",
    "reactant": {
     "name": "pentan-3-one",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.598,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 3.464,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "O",
        "x": 1.732,
        "y": 1.0,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 2,
        "b": 3,
        "o": 1
       },
       {
        "a": 3,
        "b": 4,
        "o": 1
       },
       {
        "a": 2,
        "b": 5,
        "o": 2
       }
      ]
     }
    },
    "answer": {
     "name": "pentan-3-ol",
     "smiles": "CCC(O)CC",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.598,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 3.464,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "O",
        "x": 1.732,
        "y": 1.0,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 2,
        "b": 3,
        "o": 1
       },
       {
        "a": 3,
        "b": 4,
        "o": 1
       },
       {
        "a": 2,
        "b": 5,
        "o": 1
       }
      ]
     },
     "names": [
      "pentan-3-ol",
      "3-pentanol"
     ]
    },
    "id": "lg3.3-3.6:try1.1"
   },
   {
    "type": "structure",
    "label": "(b)",
    "reagent": "NaBH₄, CH₃OH",
    "prompt": "Draw the product, or type its name.",
    "allowNone": false,
    "explain": "",
    "reactant": {
     "name": "3-methylbutanal",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.598,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -1.5,
        "chg": 0
       },
       {
        "el": "O",
        "x": 2.598,
        "y": -1.5,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 2,
        "b": 3,
        "o": 1
       },
       {
        "a": 1,
        "b": 4,
        "o": 1
       },
       {
        "a": 3,
        "b": 5,
        "o": 2
       }
      ]
     }
    },
    "answer": {
     "name": "3-methylbutan-1-ol",
     "smiles": "CC(C)CCO",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.598,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -1.5,
        "chg": 0
       },
       {
        "el": "O",
        "x": 2.598,
        "y": -1.5,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 2,
        "b": 3,
        "o": 1
       },
       {
        "a": 1,
        "b": 4,
        "o": 1
       },
       {
        "a": 3,
        "b": 5,
        "o": 1
       }
      ]
     },
     "names": [
      "3-methylbutan-1-ol",
      "3-methyl-1-butanol",
      "isoamyl alcohol",
      "isopentyl alcohol"
     ]
    },
    "id": "lg3.3-3.6:try1.2"
   },
   {
    "type": "structure",
    "label": "(c)",
    "reagent": "NaBH₄, CH₃OH",
    "prompt": "Draw the product, or type its name.",
    "allowNone": false,
    "explain": "",
    "reactant": {
     "name": "hexan-2-one",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.598,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 3.464,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 4.33,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "O",
        "x": 0.866,
        "y": -1.5,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 2,
        "b": 3,
        "o": 1
       },
       {
        "a": 3,
        "b": 4,
        "o": 1
       },
       {
        "a": 4,
        "b": 5,
        "o": 1
       },
       {
        "a": 1,
        "b": 6,
        "o": 2
       }
      ]
     }
    },
    "answer": {
     "name": "hexan-2-ol",
     "smiles": "CCCCC(C)O",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.598,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 3.464,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 4.33,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "O",
        "x": 0.866,
        "y": -1.5,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 2,
        "b": 3,
        "o": 1
       },
       {
        "a": 3,
        "b": 4,
        "o": 1
       },
       {
        "a": 4,
        "b": 5,
        "o": 1
       },
       {
        "a": 1,
        "b": 6,
        "o": 1
       }
      ]
     },
     "names": [
      "hexan-2-ol",
      "2-hexanol"
     ]
    },
    "id": "lg3.3-3.6:try1.3"
   }
  ],
  "note": ""
 },
 {
  "id": "lg3.3-3.6:back1",
  "act": 1,
  "slide": "working backwards",
  "title": "Which aldehyde or ketone was reduced?",
  "parts": [
   {
    "type": "structure",
    "label": "(a)",
    "reagent": "was made by reduction",
    "prompt": "Draw or name the aldehyde or ketone it was made from.",
    "allowNone": false,
    "explain": "",
    "reactant": {
     "name": "heptan-4-ol",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.598,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 3.464,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 4.33,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 5.196,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "O",
        "x": 2.598,
        "y": -1.5,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 2,
        "b": 3,
        "o": 1
       },
       {
        "a": 3,
        "b": 4,
        "o": 1
       },
       {
        "a": 4,
        "b": 5,
        "o": 1
       },
       {
        "a": 5,
        "b": 6,
        "o": 1
       },
       {
        "a": 3,
        "b": 7,
        "o": 1
       }
      ]
     }
    },
    "answer": {
     "name": "heptan-4-one",
     "smiles": "CCCC(=O)CCC",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.598,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 3.464,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 4.33,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 5.196,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "O",
        "x": 2.598,
        "y": -1.5,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 2,
        "b": 3,
        "o": 1
       },
       {
        "a": 3,
        "b": 4,
        "o": 1
       },
       {
        "a": 4,
        "b": 5,
        "o": 1
       },
       {
        "a": 5,
        "b": 6,
        "o": 1
       },
       {
        "a": 3,
        "b": 7,
        "o": 2
       }
      ]
     },
     "names": [
      "heptan-4-one",
      "4-heptanone",
      "dipropyl ketone"
     ]
    },
    "id": "lg3.3-3.6:back1.1"
   },
   {
    "type": "structure",
    "label": "(b)",
    "reagent": "was made by reduction",
    "prompt": "Draw or name the aldehyde or ketone it was made from.",
    "allowNone": false,
    "explain": "",
    "reactant": {
     "name": "4-methylpentan-2-ol",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.598,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 3.464,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "O",
        "x": 0.866,
        "y": -1.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.598,
        "y": -1.5,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 2,
        "b": 3,
        "o": 1
       },
       {
        "a": 3,
        "b": 4,
        "o": 1
       },
       {
        "a": 1,
        "b": 5,
        "o": 1
       },
       {
        "a": 3,
        "b": 6,
        "o": 1
       }
      ]
     }
    },
    "answer": {
     "name": "4-methylpentan-2-one",
     "smiles": "CC(C)CC(C)=O",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.598,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 3.464,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "O",
        "x": 0.866,
        "y": -1.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.598,
        "y": -1.5,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 2,
        "b": 3,
        "o": 1
       },
       {
        "a": 3,
        "b": 4,
        "o": 1
       },
       {
        "a": 1,
        "b": 5,
        "o": 2
       },
       {
        "a": 3,
        "b": 6,
        "o": 1
       }
      ]
     },
     "names": [
      "4-methylpentan-2-one",
      "4-methyl-2-pentanone",
      "methyl isobutyl ketone"
     ]
    },
    "id": "lg3.3-3.6:back1.2"
   },
   {
    "type": "structure",
    "label": "(c)",
    "reagent": "was made by reduction",
    "prompt": "Draw or name the aldehyde or ketone it was made from.",
    "allowNone": false,
    "explain": "",
    "reactant": {
     "name": "cyclopentylmethanol",
     "mol": {
      "atoms": [
       {
        "el": "O",
        "x": -0.866,
        "y": 0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.971,
        "y": -1.495,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.949,
        "y": -1.702,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.449,
        "y": -0.836,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.78,
        "y": -0.093,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 1,
        "b": 0,
        "o": 1
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 2,
        "b": 3,
        "o": 1
       },
       {
        "a": 3,
        "b": 4,
        "o": 1
       },
       {
        "a": 4,
        "b": 5,
        "o": 1
       },
       {
        "a": 5,
        "b": 6,
        "o": 1
       },
       {
        "a": 6,
        "b": 2,
        "o": 1
       }
      ]
     }
    },
    "answer": {
     "name": "cyclopentanecarbaldehyde",
     "smiles": "O=CC1CCCC1",
     "mol": {
      "atoms": [
       {
        "el": "O",
        "x": -0.866,
        "y": 0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.971,
        "y": -1.495,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.949,
        "y": -1.702,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.449,
        "y": -0.836,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.78,
        "y": -0.093,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 1,
        "b": 0,
        "o": 2
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 2,
        "b": 3,
        "o": 1
       },
       {
        "a": 3,
        "b": 4,
        "o": 1
       },
       {
        "a": 4,
        "b": 5,
        "o": 1
       },
       {
        "a": 5,
        "b": 6,
        "o": 1
       },
       {
        "a": 6,
        "b": 2,
        "o": 1
       }
      ]
     },
     "names": [
      "cyclopentanecarbaldehyde",
      "cyclopentanecarboxaldehyde",
      "cyclopentylmethanal",
      "formylcyclopentane"
     ]
    },
    "id": "lg3.3-3.6:back1.3"
   }
  ],
  "note": ""
 },
 {
  "id": "lg3.3-3.6:v2",
  "act": 1,
  "slide": "vote it out",
  "title": "Not by reduction",
  "parts": [
   {
    "type": "choice",
    "label": "",
    "prompt": "Which alcohol can NOT be made by reducing an aldehyde or ketone?",
    "options": [
     {
      "key": "A",
      "label": "butan-2-ol",
      "mol": {
       "atoms": [
        {
         "el": "C",
         "x": 0,
         "y": 0,
         "chg": 0
        },
        {
         "el": "C",
         "x": 0.866,
         "y": -0.5,
         "chg": 0
        },
        {
         "el": "C",
         "x": 1.732,
         "y": -0.0,
         "chg": 0
        },
        {
         "el": "C",
         "x": 2.598,
         "y": -0.5,
         "chg": 0
        },
        {
         "el": "O",
         "x": 0.866,
         "y": -1.5,
         "chg": 0
        }
       ],
       "bonds": [
        {
         "a": 0,
         "b": 1,
         "o": 1
        },
        {
         "a": 1,
         "b": 2,
         "o": 1
        },
        {
         "a": 2,
         "b": 3,
         "o": 1
        },
        {
         "a": 1,
         "b": 4,
         "o": 1
        }
       ]
      }
     },
     {
      "key": "B",
      "label": "2-methylpropan-2-ol",
      "mol": {
       "atoms": [
        {
         "el": "C",
         "x": 0,
         "y": 0,
         "chg": 0
        },
        {
         "el": "O",
         "x": 0.0,
         "y": -1.0,
         "chg": 0
        },
        {
         "el": "C",
         "x": -1.0,
         "y": 0.0,
         "chg": 0
        },
        {
         "el": "C",
         "x": 1.0,
         "y": 0.0,
         "chg": 0
        },
        {
         "el": "C",
         "x": 0.0,
         "y": 1.0,
         "chg": 0
        }
       ],
       "bonds": [
        {
         "a": 0,
         "b": 1,
         "o": 1
        },
        {
         "a": 0,
         "b": 2,
         "o": 1
        },
        {
         "a": 0,
         "b": 3,
         "o": 1
        },
        {
         "a": 0,
         "b": 4,
         "o": 1
        }
       ]
      }
     }
    ],
    "answer": "B",
    "explain": "2-methylpropan-2-ol is 3°: its OH carbon has no H, so no C=O could have become it.",
    "id": "lg3.3-3.6:v2.1"
   }
  ],
  "note": ""
 },
 {
  "id": "lg3.3-3.6:vsel",
  "act": 1,
  "slide": "vote it out",
  "title": "Reduce only the ketone",
  "parts": [
   {
    "type": "choice",
    "label": "",
    "prompt": "A molecule has a ketone and an ester. You want to reduce only the ketone.",
    "options": [
     {
      "key": "A",
      "label": "NaBH₄"
     },
     {
      "key": "B",
      "label": "LiAlH₄"
     }
    ],
    "answer": "A",
    "explain": "NaBH₄ reduces only aldehydes and ketones, so the ester is left alone. LiAlH₄ would reduce both.",
    "id": "lg3.3-3.6:vsel.1"
   }
  ],
  "note": ""
 },
 {
  "id": "lg3.3-3.6:try2",
  "act": 2,
  "slide": "predict the product · simple to tricky",
  "title": "Swipe right, or left on read?",
  "parts": [
   {
    "type": "structure",
    "label": "(a)",
    "reagent": "CrO₃, H₃O⁺",
    "prompt": "Draw the product, or type its name.",
    "allowNone": true,
    "explain": "",
    "reactant": {
     "name": "propanal",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "O",
        "x": 1.732,
        "y": 1.0,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 2,
        "b": 3,
        "o": 2
       }
      ]
     }
    },
    "answer": {
     "name": "propanoic acid",
     "smiles": "CCC(=O)O",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "O",
        "x": 1.732,
        "y": 1.0,
        "chg": 0
       },
       {
        "el": "O",
        "x": 2.598,
        "y": -0.5,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 2,
        "b": 3,
        "o": 2
       },
       {
        "a": 2,
        "b": 4,
        "o": 1
       }
      ]
     },
     "names": [
      "propanoic acid",
      "propionic acid"
     ]
    },
    "id": "lg3.3-3.6:try2.1"
   },
   {
    "type": "structure",
    "label": "(b)",
    "reagent": "Tollens’ reagent",
    "prompt": "Draw the product, or type its name.",
    "allowNone": true,
    "explain": "",
    "reactant": {
     "name": "hexan-3-one",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.598,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 3.464,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 4.33,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "O",
        "x": 1.732,
        "y": 1.0,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 2,
        "b": 3,
        "o": 1
       },
       {
        "a": 3,
        "b": 4,
        "o": 1
       },
       {
        "a": 4,
        "b": 5,
        "o": 1
       },
       {
        "a": 2,
        "b": 6,
        "o": 2
       }
      ]
     }
    },
    "answer": {
     "none": true,
     "name": "no reaction"
    },
    "id": "lg3.3-3.6:try2.2"
   },
   {
    "type": "structure",
    "label": "(c)",
    "reagent": "[1] Tollens’ reagent  [2] H₃O⁺",
    "prompt": "Draw the product, or type its name.",
    "allowNone": true,
    "explain": "",
    "reactant": {
     "name": "benzaldehyde",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "O",
        "x": 0.0,
        "y": -1.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": 0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.598,
        "y": 0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.598,
        "y": 1.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": 2.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": 1.5,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 2
       },
       {
        "a": 0,
        "b": 2,
        "o": 1
       },
       {
        "a": 2,
        "b": 3,
        "o": 1
       },
       {
        "a": 3,
        "b": 4,
        "o": 2
       },
       {
        "a": 4,
        "b": 5,
        "o": 1
       },
       {
        "a": 5,
        "b": 6,
        "o": 2
       },
       {
        "a": 6,
        "b": 7,
        "o": 1
       },
       {
        "a": 7,
        "b": 2,
        "o": 2
       }
      ]
     }
    },
    "answer": {
     "name": "benzoic acid",
     "smiles": "OC(=O)c1ccccc1",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "O",
        "x": 0.0,
        "y": -1.0,
        "chg": 0
       },
       {
        "el": "O",
        "x": -0.866,
        "y": 0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": 0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.598,
        "y": 0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.598,
        "y": 1.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": 2.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": 1.5,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 2
       },
       {
        "a": 0,
        "b": 2,
        "o": 1
       },
       {
        "a": 0,
        "b": 3,
        "o": 1
       },
       {
        "a": 3,
        "b": 4,
        "o": 1
       },
       {
        "a": 4,
        "b": 5,
        "o": 2
       },
       {
        "a": 5,
        "b": 6,
        "o": 1
       },
       {
        "a": 6,
        "b": 7,
        "o": 2
       },
       {
        "a": 7,
        "b": 8,
        "o": 1
       },
       {
        "a": 8,
        "b": 3,
        "o": 2
       }
      ]
     },
     "names": [
      "benzoic acid"
     ]
    },
    "id": "lg3.3-3.6:try2.3"
   }
  ],
  "note": ""
 },
 {
  "id": "lg3.3-3.6:ng2",
  "act": 2,
  "slide": "let’s try this one · LG 3.4 NG2",
  "title": "Tollens’ vs dichromate",
  "parts": [
   {
    "type": "structure",
    "label": "phenylmethanol (i)",
    "reagent": "(i) Tollens’ reagent",
    "prompt": "Draw the product, or type its name.",
    "allowNone": true,
    "explain": "",
    "reactant": {
     "name": "phenylmethanol",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "O",
        "x": 0.0,
        "y": -1.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": 0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.598,
        "y": 0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.598,
        "y": 1.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": 2.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": 1.5,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 0,
        "b": 2,
        "o": 1
       },
       {
        "a": 2,
        "b": 3,
        "o": 1
       },
       {
        "a": 3,
        "b": 4,
        "o": 2
       },
       {
        "a": 4,
        "b": 5,
        "o": 1
       },
       {
        "a": 5,
        "b": 6,
        "o": 2
       },
       {
        "a": 6,
        "b": 7,
        "o": 1
       },
       {
        "a": 7,
        "b": 2,
        "o": 2
       }
      ]
     }
    },
    "answer": {
     "none": true,
     "name": "no reaction"
    },
    "id": "lg3.3-3.6:ng2.1"
   },
   {
    "type": "structure",
    "label": "phenylmethanol (ii)",
    "reagent": "(ii) Na₂Cr₂O₇, H₂SO₄, H₂O",
    "prompt": "Draw the product, or type its name.",
    "allowNone": true,
    "explain": "",
    "reactant": {
     "name": "phenylmethanol",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "O",
        "x": 0.0,
        "y": -1.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": 0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.598,
        "y": 0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.598,
        "y": 1.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": 2.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": 1.5,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 0,
        "b": 2,
        "o": 1
       },
       {
        "a": 2,
        "b": 3,
        "o": 1
       },
       {
        "a": 3,
        "b": 4,
        "o": 2
       },
       {
        "a": 4,
        "b": 5,
        "o": 1
       },
       {
        "a": 5,
        "b": 6,
        "o": 2
       },
       {
        "a": 6,
        "b": 7,
        "o": 1
       },
       {
        "a": 7,
        "b": 2,
        "o": 2
       }
      ]
     }
    },
    "answer": {
     "name": "benzoic acid",
     "smiles": "OC(=O)c1ccccc1",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "O",
        "x": 0.0,
        "y": -1.0,
        "chg": 0
       },
       {
        "el": "O",
        "x": -0.866,
        "y": 0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": 0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.598,
        "y": 0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.598,
        "y": 1.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": 2.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": 1.5,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 2
       },
       {
        "a": 0,
        "b": 2,
        "o": 1
       },
       {
        "a": 0,
        "b": 3,
        "o": 1
       },
       {
        "a": 3,
        "b": 4,
        "o": 1
       },
       {
        "a": 4,
        "b": 5,
        "o": 2
       },
       {
        "a": 5,
        "b": 6,
        "o": 1
       },
       {
        "a": 6,
        "b": 7,
        "o": 2
       },
       {
        "a": 7,
        "b": 8,
        "o": 1
       },
       {
        "a": 8,
        "b": 3,
        "o": 2
       }
      ]
     },
     "names": [
      "benzoic acid"
     ]
    },
    "id": "lg3.3-3.6:ng2.2"
   },
   {
    "type": "structure",
    "label": "5-hydroxyhexanal (i)",
    "reagent": "(i) Tollens’ reagent",
    "prompt": "Draw the product, or type its name.",
    "allowNone": true,
    "explain": "",
    "reactant": {
     "name": "5-hydroxyhexanal",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.598,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 3.464,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 4.33,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "O",
        "x": 0.866,
        "y": -1.5,
        "chg": 0
       },
       {
        "el": "O",
        "x": 4.33,
        "y": -1.5,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 2,
        "b": 3,
        "o": 1
       },
       {
        "a": 3,
        "b": 4,
        "o": 1
       },
       {
        "a": 4,
        "b": 5,
        "o": 1
       },
       {
        "a": 1,
        "b": 6,
        "o": 1
       },
       {
        "a": 5,
        "b": 7,
        "o": 2
       }
      ]
     }
    },
    "answer": {
     "name": "5-hydroxyhexanoic acid",
     "smiles": "CC(O)CCCC(=O)O",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.598,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 3.464,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 4.33,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "O",
        "x": 0.866,
        "y": -1.5,
        "chg": 0
       },
       {
        "el": "O",
        "x": 4.33,
        "y": -1.5,
        "chg": 0
       },
       {
        "el": "O",
        "x": 5.196,
        "y": -0.0,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 2,
        "b": 3,
        "o": 1
       },
       {
        "a": 3,
        "b": 4,
        "o": 1
       },
       {
        "a": 4,
        "b": 5,
        "o": 1
       },
       {
        "a": 1,
        "b": 6,
        "o": 1
       },
       {
        "a": 5,
        "b": 7,
        "o": 2
       },
       {
        "a": 5,
        "b": 8,
        "o": 1
       }
      ]
     },
     "names": [
      "5-hydroxyhexanoic acid"
     ]
    },
    "id": "lg3.3-3.6:ng2.3"
   },
   {
    "type": "structure",
    "label": "5-hydroxyhexanal (ii)",
    "reagent": "(ii) Na₂Cr₂O₇, H₂SO₄, H₂O",
    "prompt": "Draw the product, or type its name.",
    "allowNone": true,
    "explain": "",
    "reactant": {
     "name": "5-hydroxyhexanal",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.598,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 3.464,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 4.33,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "O",
        "x": 0.866,
        "y": -1.5,
        "chg": 0
       },
       {
        "el": "O",
        "x": 4.33,
        "y": -1.5,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 2,
        "b": 3,
        "o": 1
       },
       {
        "a": 3,
        "b": 4,
        "o": 1
       },
       {
        "a": 4,
        "b": 5,
        "o": 1
       },
       {
        "a": 1,
        "b": 6,
        "o": 1
       },
       {
        "a": 5,
        "b": 7,
        "o": 2
       }
      ]
     }
    },
    "answer": {
     "name": "5-oxohexanoic acid",
     "smiles": "CC(=O)CCCC(=O)O",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.598,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 3.464,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 4.33,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "O",
        "x": 0.866,
        "y": -1.5,
        "chg": 0
       },
       {
        "el": "O",
        "x": 4.33,
        "y": -1.5,
        "chg": 0
       },
       {
        "el": "O",
        "x": 5.196,
        "y": -0.0,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 2,
        "b": 3,
        "o": 1
       },
       {
        "a": 3,
        "b": 4,
        "o": 1
       },
       {
        "a": 4,
        "b": 5,
        "o": 1
       },
       {
        "a": 1,
        "b": 6,
        "o": 2
       },
       {
        "a": 5,
        "b": 7,
        "o": 2
       },
       {
        "a": 5,
        "b": 8,
        "o": 1
       }
      ]
     },
     "names": [
      "5-oxohexanoic acid"
     ]
    },
    "id": "lg3.3-3.6:ng2.4"
   }
  ],
  "note": ""
 },
 {
  "id": "lg3.3-3.6:v3",
  "act": 2,
  "slide": "vote it out",
  "title": "Which one turns into a mirror?",
  "parts": [
   {
    "type": "choice",
    "label": "",
    "prompt": "Tollens’ reagent is added to two tubes. Which one turns into a mirror?",
    "options": [
     {
      "key": "A",
      "label": "hexanal",
      "mol": {
       "atoms": [
        {
         "el": "C",
         "x": 0,
         "y": 0,
         "chg": 0
        },
        {
         "el": "C",
         "x": 0.866,
         "y": -0.5,
         "chg": 0
        },
        {
         "el": "C",
         "x": 1.732,
         "y": -0.0,
         "chg": 0
        },
        {
         "el": "C",
         "x": 2.598,
         "y": -0.5,
         "chg": 0
        },
        {
         "el": "C",
         "x": 3.464,
         "y": -0.0,
         "chg": 0
        },
        {
         "el": "C",
         "x": 4.33,
         "y": -0.5,
         "chg": 0
        },
        {
         "el": "O",
         "x": 5.196,
         "y": -0.0,
         "chg": 0
        }
       ],
       "bonds": [
        {
         "a": 0,
         "b": 1,
         "o": 1
        },
        {
         "a": 1,
         "b": 2,
         "o": 1
        },
        {
         "a": 2,
         "b": 3,
         "o": 1
        },
        {
         "a": 3,
         "b": 4,
         "o": 1
        },
        {
         "a": 4,
         "b": 5,
         "o": 1
        },
        {
         "a": 5,
         "b": 6,
         "o": 2
        }
       ]
      }
     },
     {
      "key": "B",
      "label": "hexan-3-one",
      "mol": {
       "atoms": [
        {
         "el": "C",
         "x": 0,
         "y": 0,
         "chg": 0
        },
        {
         "el": "C",
         "x": 0.866,
         "y": -0.5,
         "chg": 0
        },
        {
         "el": "C",
         "x": 1.732,
         "y": -0.0,
         "chg": 0
        },
        {
         "el": "C",
         "x": 2.598,
         "y": -0.5,
         "chg": 0
        },
        {
         "el": "C",
         "x": 3.464,
         "y": -0.0,
         "chg": 0
        },
        {
         "el": "C",
         "x": 4.33,
         "y": -0.5,
         "chg": 0
        },
        {
         "el": "O",
         "x": 1.732,
         "y": 1.0,
         "chg": 0
        }
       ],
       "bonds": [
        {
         "a": 0,
         "b": 1,
         "o": 1
        },
        {
         "a": 1,
         "b": 2,
         "o": 1
        },
        {
         "a": 2,
         "b": 3,
         "o": 1
        },
        {
         "a": 3,
         "b": 4,
         "o": 1
        },
        {
         "a": 4,
         "b": 5,
         "o": 1
        },
        {
         "a": 2,
         "b": 6,
         "o": 2
        }
       ]
      }
     }
    ],
    "answer": "A",
    "explain": "Hexanal is an aldehyde: its H is oxidized off and Ag⁺ is reduced to a silver mirror. Hexan-3-one has no such H.",
    "id": "lg3.3-3.6:v3.1"
   }
  ],
  "note": ""
 },
 {
  "id": "lg3.3-3.6:v4",
  "act": 2,
  "slide": "vote it out",
  "title": "Why ketones resist",
  "parts": [
   {
    "type": "choice",
    "label": "",
    "prompt": "Why are ketones more resistant to oxidation than aldehydes?",
    "options": [
     {
      "key": "A",
      "label": "no H on the C=O carbon"
     },
     {
      "key": "B",
      "label": "the C=O bond is too strong"
     }
    ],
    "answer": "A",
    "explain": "Oxidizing an aldehyde removes the H on its carbonyl carbon; a ketone has none to remove.",
    "id": "lg3.3-3.6:v4.1"
   }
  ],
  "note": ""
 },
 {
  "id": "lg3.3-3.6:try3",
  "act": 3,
  "slide": "predict the cyanohydrin",
  "title": "Predict the cyanohydrin",
  "parts": [
   {
    "type": "structure",
    "label": "(a)",
    "reagent": "HCN, KCN",
    "prompt": "Draw the product, or type its name.",
    "allowNone": false,
    "explain": "",
    "reactant": {
     "name": "pentanal",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.598,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 3.464,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "O",
        "x": 4.33,
        "y": -0.5,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 2,
        "b": 3,
        "o": 1
       },
       {
        "a": 3,
        "b": 4,
        "o": 1
       },
       {
        "a": 4,
        "b": 5,
        "o": 2
       }
      ]
     }
    },
    "answer": {
     "name": "2-hydroxyhexanenitrile",
     "smiles": "CCCCC(O)C#N",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.598,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 3.464,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "O",
        "x": 3.464,
        "y": 1.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 4.33,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "N",
        "x": 5.196,
        "y": -1.0,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 2,
        "b": 3,
        "o": 1
       },
       {
        "a": 3,
        "b": 4,
        "o": 1
       },
       {
        "a": 4,
        "b": 5,
        "o": 1
       },
       {
        "a": 4,
        "b": 6,
        "o": 1
       },
       {
        "a": 6,
        "b": 7,
        "o": 3
       }
      ]
     },
     "names": [
      "2-hydroxyhexanenitrile"
     ]
    },
    "id": "lg3.3-3.6:try3.1"
   },
   {
    "type": "structure",
    "label": "(b)",
    "reagent": "HCN, KCN",
    "prompt": "Draw the product, or type its name.",
    "allowNone": false,
    "explain": "",
    "reactant": {
     "name": "pentan-2-one",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.598,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 3.464,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "O",
        "x": 0.866,
        "y": -1.5,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 2,
        "b": 3,
        "o": 1
       },
       {
        "a": 3,
        "b": 4,
        "o": 1
       },
       {
        "a": 1,
        "b": 5,
        "o": 2
       }
      ]
     }
    },
    "answer": {
     "name": "2-hydroxy-2-methylpentanenitrile",
     "smiles": "CCCC(C)(O)C#N",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.598,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 3.464,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "O",
        "x": 2.598,
        "y": 0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.598,
        "y": -1.5,
        "chg": 0
       },
       {
        "el": "N",
        "x": 2.598,
        "y": -2.5,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 2,
        "b": 3,
        "o": 1
       },
       {
        "a": 3,
        "b": 4,
        "o": 1
       },
       {
        "a": 3,
        "b": 5,
        "o": 1
       },
       {
        "a": 3,
        "b": 6,
        "o": 1
       },
       {
        "a": 6,
        "b": 7,
        "o": 3
       }
      ]
     },
     "names": [
      "2-hydroxy-2-methylpentanenitrile"
     ]
    },
    "id": "lg3.3-3.6:try3.2"
   },
   {
    "type": "structure",
    "label": "(c)",
    "reagent": "HCN, KCN",
    "prompt": "Draw the product, or type its name.",
    "allowNone": false,
    "explain": "",
    "reactant": {
     "name": "propanal",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "O",
        "x": 1.732,
        "y": 1.0,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 2,
        "b": 3,
        "o": 2
       }
      ]
     }
    },
    "answer": {
     "name": "2-hydroxybutanenitrile",
     "smiles": "CCC(O)C#N",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "O",
        "x": 1.732,
        "y": 1.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.598,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "N",
        "x": 3.464,
        "y": -1.0,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 2,
        "b": 3,
        "o": 1
       },
       {
        "a": 2,
        "b": 4,
        "o": 1
       },
       {
        "a": 4,
        "b": 5,
        "o": 3
       }
      ]
     },
     "names": [
      "2-hydroxybutanenitrile"
     ]
    },
    "id": "lg3.3-3.6:try3.3"
   }
  ],
  "note": ""
 },
 {
  "id": "lg3.3-3.6:back3",
  "act": 3,
  "slide": "working backwards",
  "title": "Which aldehyde or ketone was used?",
  "parts": [
   {
    "type": "structure",
    "label": "(a)",
    "reagent": "was made with HCN, KCN",
    "prompt": "Draw or name the aldehyde or ketone it was made from.",
    "allowNone": false,
    "explain": "",
    "reactant": {
     "name": "2-hydroxy-3-methylbutanenitrile",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -1.5,
        "chg": 0
       },
       {
        "el": "O",
        "x": 1.732,
        "y": 1.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.598,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "N",
        "x": 3.464,
        "y": -1.0,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 1,
        "b": 3,
        "o": 1
       },
       {
        "a": 2,
        "b": 4,
        "o": 1
       },
       {
        "a": 2,
        "b": 5,
        "o": 1
       },
       {
        "a": 5,
        "b": 6,
        "o": 3
       }
      ]
     }
    },
    "answer": {
     "name": "2-methylpropanal",
     "smiles": "CC(C)C=O",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -1.5,
        "chg": 0
       },
       {
        "el": "O",
        "x": 1.732,
        "y": 1.0,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 1,
        "b": 3,
        "o": 1
       },
       {
        "a": 2,
        "b": 4,
        "o": 2
       }
      ]
     },
     "names": [
      "2-methylpropanal",
      "2-methylpropionaldehyde",
      "isobutyraldehyde",
      "isobutanal"
     ]
    },
    "id": "lg3.3-3.6:back3.1"
   },
   {
    "type": "structure",
    "label": "(b)",
    "reagent": "was made with HCN, KCN",
    "prompt": "Draw or name the aldehyde or ketone it was made from.",
    "allowNone": false,
    "explain": "",
    "reactant": {
     "name": "1-hydroxycyclopentane-1-carbonitrile",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0.0,
        "y": -0.851,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.809,
        "y": -0.263,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.5,
        "y": 0.688,
        "chg": 0
       },
       {
        "el": "C",
        "x": -0.5,
        "y": 0.688,
        "chg": 0
       },
       {
        "el": "C",
        "x": -0.809,
        "y": -0.263,
        "chg": 0
       },
       {
        "el": "O",
        "x": -0.866,
        "y": -1.351,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -1.351,
        "chg": 0
       },
       {
        "el": "N",
        "x": 1.732,
        "y": -1.851,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 2,
        "b": 3,
        "o": 1
       },
       {
        "a": 3,
        "b": 4,
        "o": 1
       },
       {
        "a": 4,
        "b": 0,
        "o": 1
       },
       {
        "a": 0,
        "b": 5,
        "o": 1
       },
       {
        "a": 0,
        "b": 6,
        "o": 1
       },
       {
        "a": 6,
        "b": 7,
        "o": 3
       }
      ]
     }
    },
    "answer": {
     "name": "cyclopentanone",
     "smiles": "O=C1CCCC1",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0.0,
        "y": -0.851,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.809,
        "y": -0.263,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.5,
        "y": 0.688,
        "chg": 0
       },
       {
        "el": "C",
        "x": -0.5,
        "y": 0.688,
        "chg": 0
       },
       {
        "el": "C",
        "x": -0.809,
        "y": -0.263,
        "chg": 0
       },
       {
        "el": "O",
        "x": 0.0,
        "y": -1.851,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 2,
        "b": 3,
        "o": 1
       },
       {
        "a": 3,
        "b": 4,
        "o": 1
       },
       {
        "a": 4,
        "b": 0,
        "o": 1
       },
       {
        "a": 0,
        "b": 5,
        "o": 2
       }
      ]
     },
     "names": [
      "cyclopentanone"
     ]
    },
    "id": "lg3.3-3.6:back3.2"
   },
   {
    "type": "structure",
    "label": "(c)",
    "reagent": "was made with HCN, KCN",
    "prompt": "Draw or name the aldehyde or ketone it was made from.",
    "allowNone": false,
    "explain": "",
    "reactant": {
     "name": "2-ethyl-2-hydroxybutanenitrile",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.598,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 3.464,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "O",
        "x": 1.732,
        "y": 1.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -1.0,
        "chg": 0
       },
       {
        "el": "N",
        "x": 1.732,
        "y": -2.0,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 2,
        "b": 3,
        "o": 1
       },
       {
        "a": 3,
        "b": 4,
        "o": 1
       },
       {
        "a": 2,
        "b": 5,
        "o": 1
       },
       {
        "a": 2,
        "b": 6,
        "o": 1
       },
       {
        "a": 6,
        "b": 7,
        "o": 3
       }
      ]
     }
    },
    "answer": {
     "name": "pentan-3-one",
     "smiles": "CCC(=O)CC",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.598,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 3.464,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "O",
        "x": 1.732,
        "y": 1.0,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 2,
        "b": 3,
        "o": 1
       },
       {
        "a": 3,
        "b": 4,
        "o": 1
       },
       {
        "a": 2,
        "b": 5,
        "o": 2
       }
      ]
     },
     "names": [
      "pentan-3-one",
      "3-pentanone",
      "diethyl ketone"
     ]
    },
    "id": "lg3.3-3.6:back3.3"
   }
  ],
  "note": ""
 },
 {
  "id": "lg3.3-3.6:v5",
  "act": 3,
  "slide": "vote it out",
  "title": "Which species attacks?",
  "parts": [
   {
    "type": "choice",
    "label": "",
    "prompt": "In step 1, which species attacks the carbonyl carbon?",
    "options": [
     {
      "key": "A",
      "label": "HCN"
     },
     {
      "key": "B",
      "label": "⁻:C≡N:"
     }
    ],
    "answer": "B",
    "explain": "The cyanide ion: a negatively charged carbon nucleophile. HCN only supplies the H⁺ in step 2.",
    "id": "lg3.3-3.6:v5.1"
   }
  ],
  "note": ""
 },
 {
  "id": "lg3.3-3.6:v6",
  "act": 3,
  "slide": "vote it out",
  "title": "Count the carbons",
  "parts": [
   {
    "type": "choice",
    "label": "",
    "prompt": "How many carbons are in the cyanohydrin made from propanal?",
    "options": [
     {
      "key": "A",
      "label": "3"
     },
     {
      "key": "B",
      "label": "4"
     }
    ],
    "answer": "B",
    "explain": "Propanal has 3 carbons; the CN adds one more: 2-hydroxybutanenitrile has 4.",
    "id": "lg3.3-3.6:v6.1"
   }
  ],
  "note": ""
 },
 {
  "id": "lg3.3-3.6:cass",
  "act": 3,
  "slide": "LG 3.5 Knot · back to the cassava",
  "title": "Run it backwards",
  "parts": [
   {
    "type": "structure",
    "label": "1",
    "reagent": "HCN",
    "prompt": "Cassava’s last step breaks acetone cyanohydrin into propanone and HCN. Draw the product of the reverse reaction.",
    "allowNone": false,
    "explain": "",
    "reactant": {
     "name": "propanone",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "O",
        "x": 0.866,
        "y": -1.5,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 1,
        "b": 3,
        "o": 2
       }
      ]
     }
    },
    "answer": {
     "name": "2-hydroxy-2-methylpropanenitrile",
     "smiles": "CC(C)(O)C#N",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "O",
        "x": 0.866,
        "y": 0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -1.5,
        "chg": 0
       },
       {
        "el": "N",
        "x": 0.866,
        "y": -2.5,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 1,
        "b": 3,
        "o": 1
       },
       {
        "a": 1,
        "b": 4,
        "o": 1
       },
       {
        "a": 4,
        "b": 5,
        "o": 3
       }
      ]
     },
     "names": [
      "2-hydroxy-2-methylpropanenitrile",
      "acetone cyanohydrin"
     ]
    },
    "id": "lg3.3-3.6:cass.1"
   },
   {
    "type": "choice",
    "label": "2",
    "prompt": "Which atom of cyanide bonds to the carbonyl carbon?",
    "options": [
     {
      "key": "A",
      "label": "C"
     },
     {
      "key": "B",
      "label": "N"
     }
    ],
    "answer": "A",
    "explain": "The C of CN⁻ (lone pair, negative charge) forms a new C–C bond.",
    "id": "lg3.3-3.6:cass.2"
   },
   {
    "type": "text",
    "label": "3",
    "prompt": "Extend: why does soaking and cooking cassava in an open pot make it safer?",
    "model": "Cyanohydrin formation is reversible: in an open pot the HCN gas escapes, so the breakdown runs to completion and the toxin leaves the food.",
    "id": "lg3.3-3.6:cass.3"
   }
  ],
  "note": ""
 },
 {
  "id": "lg3.3-3.6:qf6",
  "act": 4,
  "slide": "quick-fire",
  "title": "Which tests are positive?",
  "parts": [
   {
    "type": "tests",
    "label": "propanal",
    "compound": {
     "name": "propanal",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "O",
        "x": 1.732,
        "y": 1.0,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 2,
        "b": 3,
        "o": 2
       }
      ]
     }
    },
    "tests": [
     "Fehling’s",
     "Tollens’",
     "iodoform"
    ],
    "answer": [
     "+",
     "+",
     "-"
    ],
    "explain": "An aldehyde, but no CH₃ on the C=O carbon.",
    "id": "lg3.3-3.6:qf6.1"
   },
   {
    "type": "tests",
    "label": "pentan-2-one",
    "compound": {
     "name": "pentan-2-one",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.598,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 3.464,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "O",
        "x": 0.866,
        "y": -1.5,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 2,
        "b": 3,
        "o": 1
       },
       {
        "a": 3,
        "b": 4,
        "o": 1
       },
       {
        "a": 1,
        "b": 5,
        "o": 2
       }
      ]
     }
    },
    "tests": [
     "Fehling’s",
     "Tollens’",
     "iodoform"
    ],
    "answer": [
     "-",
     "-",
     "+"
    ],
    "explain": "A methyl ketone.",
    "id": "lg3.3-3.6:qf6.2"
   },
   {
    "type": "tests",
    "label": "pentan-3-one",
    "compound": {
     "name": "pentan-3-one",
     "mol": {
      "atoms": [
       {
        "el": "C",
        "x": 0,
        "y": 0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 0.866,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 1.732,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "C",
        "x": 2.598,
        "y": -0.5,
        "chg": 0
       },
       {
        "el": "C",
        "x": 3.464,
        "y": -0.0,
        "chg": 0
       },
       {
        "el": "O",
        "x": 1.732,
        "y": 1.0,
        "chg": 0
       }
      ],
      "bonds": [
       {
        "a": 0,
        "b": 1,
        "o": 1
       },
       {
        "a": 1,
        "b": 2,
        "o": 1
       },
       {
        "a": 2,
        "b": 3,
        "o": 1
       },
       {
        "a": 3,
        "b": 4,
        "o": 1
       },
       {
        "a": 2,
        "b": 5,
        "o": 2
       }
      ]
     }
    },
    "tests": [
     "Fehling’s",
     "Tollens’",
     "iodoform"
    ],
    "answer": [
     "-",
     "-",
     "-"
    ],
    "explain": "A ketone with ethyls on both sides.",
    "id": "lg3.3-3.6:qf6.3"
   }
  ],
  "note": ""
 },
 {
  "id": "lg3.3-3.6:mystery",
  "act": 4,
  "slide": "mystery tubes",
  "title": "Match each unknown to its compound",
  "parts": [
   {
    "type": "match",
    "prompt": "Match each unknown to its compound.",
    "items": [
     {
      "key": "X",
      "info": "Fehling’s +  ·  Tollens’ +  ·  iodoform −"
     },
     {
      "key": "Y",
      "info": "Fehling’s −  ·  Tollens’ −  ·  iodoform +"
     },
     {
      "key": "Z",
      "info": "Fehling’s −  ·  Tollens’ −  ·  iodoform −"
     }
    ],
    "options": [
     "3-methylbutanal",
     "hexan-2-one",
     "hexan-3-one"
    ],
    "answer": {
     "X": "3-methylbutanal",
     "Y": "hexan-2-one",
     "Z": "hexan-3-one"
    },
    "explain": "X: aldehyde (oxidized, no CH₃–C=O). Y: methyl ketone. Z: ketone without CH₃ on the C=O.",
    "id": "lg3.3-3.6:mystery.1"
   }
  ],
  "note": ""
 },
 {
  "id": "lg3.3-3.6:bottles",
  "act": 4,
  "slide": "back to the bottles",
  "title": "Name each bottle",
  "parts": [
   {
    "type": "match",
    "prompt": "Three bottles lost their labels. Name each bottle from its test results.",
    "items": [
     {
      "key": "A",
      "info": "Tollens’ +  ·  Fehling’s +  ·  iodoform −"
     },
     {
      "key": "B",
      "info": "Tollens’ +  ·  Fehling’s +  ·  iodoform +"
     },
     {
      "key": "C",
      "info": "Tollens’ −  ·  Fehling’s −  ·  iodoform +"
     }
    ],
    "options": [
     "methanal",
     "ethanal",
     "propanone"
    ],
    "answer": {
     "A": "methanal",
     "B": "ethanal",
     "C": "propanone"
    },
    "explain": "A: aldehyde with no CH₃–C=O. B: the only aldehyde with CH₃–C=O. C: a methyl ketone.",
    "id": "lg3.3-3.6:bottles.1"
   }
  ],
  "note": ""
 },
 {
  "id": "lg3.3-3.6:v7",
  "act": 4,
  "slide": "vote it out",
  "title": "Mirror but no yellow",
  "parts": [
   {
    "type": "choice",
    "label": "",
    "prompt": "A compound gives a silver mirror but no yellow precipitate. Which could it be?",
    "options": [
     {
      "key": "A",
      "label": "propanal",
      "mol": {
       "atoms": [
        {
         "el": "C",
         "x": 0,
         "y": 0,
         "chg": 0
        },
        {
         "el": "C",
         "x": 0.866,
         "y": -0.5,
         "chg": 0
        },
        {
         "el": "C",
         "x": 1.732,
         "y": -0.0,
         "chg": 0
        },
        {
         "el": "O",
         "x": 1.732,
         "y": 1.0,
         "chg": 0
        }
       ],
       "bonds": [
        {
         "a": 0,
         "b": 1,
         "o": 1
        },
        {
         "a": 1,
         "b": 2,
         "o": 1
        },
        {
         "a": 2,
         "b": 3,
         "o": 2
        }
       ]
      }
     },
     {
      "key": "B",
      "label": "pentan-2-one",
      "mol": {
       "atoms": [
        {
         "el": "C",
         "x": 0,
         "y": 0,
         "chg": 0
        },
        {
         "el": "C",
         "x": 0.866,
         "y": -0.5,
         "chg": 0
        },
        {
         "el": "C",
         "x": 1.732,
         "y": -0.0,
         "chg": 0
        },
        {
         "el": "C",
         "x": 2.598,
         "y": -0.5,
         "chg": 0
        },
        {
         "el": "C",
         "x": 3.464,
         "y": -0.0,
         "chg": 0
        },
        {
         "el": "O",
         "x": 0.866,
         "y": -1.5,
         "chg": 0
        }
       ],
       "bonds": [
        {
         "a": 0,
         "b": 1,
         "o": 1
        },
        {
         "a": 1,
         "b": 2,
         "o": 1
        },
        {
         "a": 2,
         "b": 3,
         "o": 1
        },
        {
         "a": 3,
         "b": 4,
         "o": 1
        },
        {
         "a": 1,
         "b": 5,
         "o": 2
        }
       ]
      }
     }
    ],
    "answer": "A",
    "explain": "A mirror means an aldehyde; no iodoform means no CH₃ on the C=O carbon. Propanal fits.",
    "id": "lg3.3-3.6:v7.1"
   }
  ],
  "note": ""
 },
 {
  "id": "lg3.3-3.6:v8",
  "act": 4,
  "slide": "vote it out",
  "title": "Pale yellow precipitate",
  "parts": [
   {
    "type": "choice",
    "label": "",
    "prompt": "Which compound gives a pale yellow precipitate with I₂ and NaOH?",
    "options": [
     {
      "key": "A",
      "label": "pentan-2-one",
      "mol": {
       "atoms": [
        {
         "el": "C",
         "x": 0,
         "y": 0,
         "chg": 0
        },
        {
         "el": "C",
         "x": 0.866,
         "y": -0.5,
         "chg": 0
        },
        {
         "el": "C",
         "x": 1.732,
         "y": -0.0,
         "chg": 0
        },
        {
         "el": "C",
         "x": 2.598,
         "y": -0.5,
         "chg": 0
        },
        {
         "el": "C",
         "x": 3.464,
         "y": -0.0,
         "chg": 0
        },
        {
         "el": "O",
         "x": 0.866,
         "y": -1.5,
         "chg": 0
        }
       ],
       "bonds": [
        {
         "a": 0,
         "b": 1,
         "o": 1
        },
        {
         "a": 1,
         "b": 2,
         "o": 1
        },
        {
         "a": 2,
         "b": 3,
         "o": 1
        },
        {
         "a": 3,
         "b": 4,
         "o": 1
        },
        {
         "a": 1,
         "b": 5,
         "o": 2
        }
       ]
      }
     },
     {
      "key": "B",
      "label": "pentan-3-one",
      "mol": {
       "atoms": [
        {
         "el": "C",
         "x": 0,
         "y": 0,
         "chg": 0
        },
        {
         "el": "C",
         "x": 0.866,
         "y": -0.5,
         "chg": 0
        },
        {
         "el": "C",
         "x": 1.732,
         "y": -0.0,
         "chg": 0
        },
        {
         "el": "C",
         "x": 2.598,
         "y": -0.5,
         "chg": 0
        },
        {
         "el": "C",
         "x": 3.464,
         "y": -0.0,
         "chg": 0
        },
        {
         "el": "O",
         "x": 1.732,
         "y": 1.0,
         "chg": 0
        }
       ],
       "bonds": [
        {
         "a": 0,
         "b": 1,
         "o": 1
        },
        {
         "a": 1,
         "b": 2,
         "o": 1
        },
        {
         "a": 2,
         "b": 3,
         "o": 1
        },
        {
         "a": 3,
         "b": 4,
         "o": 1
        },
        {
         "a": 2,
         "b": 5,
         "o": 2
        }
       ]
      }
     }
    ],
    "answer": "A",
    "explain": "Pentan-2-one has CH₃ on the C=O carbon: a methyl ketone. Pentan-3-one has ethyl groups on both sides.",
    "id": "lg3.3-3.6:v8.1"
   }
  ],
  "note": ""
 }
];
