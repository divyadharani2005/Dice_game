// import React, { useState } from 'react'

// const App = () => {
//   const[secore,setScore] = useState(0);
//   const[dice,setDice] = useState(1);
//   const rollDice = () =>{
//     const roll = Math.floor(Math.random()*6)+1;
//     setDice(roll)
//     setScore(secore + roll);
//   }
//   return (
//     <div>
//       <h1>Dice Game</h1>
//       <p>You Rolled:{dice}</p>
//       <p>Total score:{secore}</p>
//       <button onClick={rollDice}>Roll Dice</button>
//     </div>
//   )
// }

// export default App




// import React, { useState } from "react";

// const App = () => {
//   const [name1, setName1] = useState("");
//   const [name2, setName2] = useState("");
//   const [result, setResult] = useState("");

//   const calculateFlames = () => {
//     if (!name1 || !name2) {
//       setResult("Please enter both names!");
//       return;
//     }

//     // Remove spaces & convert to lowercase
//     let n1 = name1.toLowerCase().replace(/\s+/g, "");
//     let n2 = name2.toLowerCase().replace(/\s+/g, "");

//     // Convert names to arrays
//     let arr1 = n1.split("");
//     let arr2 = n2.split("");

//     // Remove common letters
//     arr1.forEach((ch) => {
//       const index = arr2.indexOf(ch);
//       if (index !== -1) {
//         arr2.splice(index, 1);
//         arr1.splice(arr1.indexOf(ch), 1);
//       }
//     });

//     const count = arr1.length + arr2.length;

//     if (count === 0) {
//       setResult("Same names! Try again.");
//       return;
//     }

//     // FLAMES logic
//     const flames = ["Friends", "Love", "Affection", "Marriage", "Enemy", "Siblings"];
//     let index = 0;

//     while (flames.length > 1) {
//       index = (index + count - 1) % flames.length;
//       flames.splice(index, 1);
//     }

//     setResult(`Relationship is: ${flames[0]}`);
//   };

//   return (
//     <div style={{ textAlign: "center", marginTop: "50px" }}>
//       <h1>🔥 FLAMES Calculator 🔥</h1>

//       <input
//         type="text"
//         placeholder="Enter First Name"
//         value={name1}
//         onChange={(e) => setName1(e.target.value)}
//       />
//       <br /><br />

//       <input
//         type="text"
//         placeholder="Enter Second Name"
//         value={name2}
//         onChange={(e) => setName2(e.target.value)}
//       />
//       <br /><br />

//       <button onClick={calculateFlames}>Check Relationship</button>

//       <h2 style={{ marginTop: "20px", color: "green" }}>{result}</h2>
//     </div>
//   );
// };

// export default App;


import React, { useState } from "react";

const App = () => {
  const [number, setNumber] = useState(Math.floor(Math.random() * 10) + 1); // Secret number
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("");
  const [attempts, setAttempts] = useState(0);

  const checkGuess = () => {
    const userGuess = parseInt(guess);

    if (!userGuess || userGuess < 1 || userGuess > 10) {
      setMessage("⚠️ Please enter a number between 1 and 10!");
      return;
    }

    setAttempts(attempts + 1);

    if (userGuess === number) {
      setMessage(`🎉 Correct! You guessed it in ${attempts + 1} tries.`);
    } else if (userGuess < number) {
      setMessage("📉 Too low! Try again.");
    } else {
      setMessage("📈 Too high! Try again.");
    }
  };

  const resetGame = () => {
    setNumber(Math.floor(Math.random() * 10) + 1);
    setGuess("");
    setMessage("");
    setAttempts(0);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>🎯 Number Guessing Game</h1>
      <p>Guess a number between <b>1 and 10</b></p>

      <input
        type="number"
        value={guess}
        onChange={(e) => setGuess(e.target.value)}
        placeholder="Enter your guess"
      />
      <br /><br />

      <button onClick={checkGuess}>Check Guess</button>
      <button onClick={resetGame} style={{ marginLeft: "10px" }}>
        Reset
      </button>

      <h2 style={{ marginTop: "20px" }}>{message}</h2>
    </div>
  );  
};
 
export default App;
