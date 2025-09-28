 
//import useState below

import  { useState } from "react";





export  default function QuoteGenerator() {

   const [Hovered, setHovered] = useState(false);
          const [quote, setQuote] = useState(" ");
          const [color, setColor] = useState("#120101");

const quotes = [
  "You can't use up creativity. The more you use, the more you have. - Maya Angelou",
  "The best way to predict the future is to create it. - Peter Drucker",
  "Let us pick up our books and our pens, they are the most powerful weapons. - Malala Yousafzai",
  "The only way to do great work is to love what you do. - Steve Jobs",
  "It always seems impossible until it’s done. - Nelson Mandela",
  "I am not afraid... I was born to do this. - Joan of Arc",
  "Believe you can and you’re halfway there. - Theodore Roosevelt"
];


const colors = ["##120101", "#7d7d7d", "#141530", "#28301d", "#111c11", "#1a1521", "#2b2b14"];


function getRandomQuote() {
 
          
          const randomIndex = Math.floor(Math.random() * quotes.length);
      
          const randomColorIndex = Math.floor(Math.random()*colors.length);


          setQuote (quotes[randomIndex]);
          setColor (colors[randomColorIndex]);



}

  function hoverMouseLeave() {

setHovered(false);
    
  }

    function hoverMouseEnter() {

    setHovered(true);

  }


//let wrapperDiv = document.getElementById("wrapper");

  //wrapperDiv.style.backgroundColor = color;
  //wrapperDiv.style.color = color;

    return (
      <div id="wrapper">
    <h1 id="tittle" >Quote Generator</h1>
    <h2>Relax and Take a Chill Pill</h2>
    <div id="quote-div">
      <p id="quote-text">{quote} </p>
    </div>
    <button 
    id="quote-button"  
    className={`generate-button ${Hovered ? "hovered" : ""}`}
      onMouseOver={hoverMouseEnter} 
      onMouseLeave={hoverMouseLeave}
    onClick={getRandomQuote}>Generate Quote</button>
  </div>
    );
  

}