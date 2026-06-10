
import React from 'react';

// 1. Pass 'props' as an argument to the function
function Greet(props) {  
  // 2. Use curly braces {} to embed the dynamic name variable
  return <h6>Hello {props.name}</h6>;   
}  

export default Greet;
