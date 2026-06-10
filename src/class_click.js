import React, { Component } from 'react'
   class fantom extends React.Component{
    constructor(){
    super()
     this.state={

    data: 0
    }
    }
    inc(){
     this.setState({
        data: this.state.data +1  
     })}
     render(){
       return(
        <div>
       {this.state.data}
      <button onClick={()=>this.inc()}> Press_Enter</button>
        </div>
       )
       }
       }
       export default fantom;
       