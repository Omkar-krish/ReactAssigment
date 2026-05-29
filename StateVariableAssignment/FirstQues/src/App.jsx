import React,{Component}from "react"
import "./App.css"
class App extends Component
{
   constructor(){
    super();
    this.state={
       first:"10",
       second:"20"
    }
   }
   /*
   updateFirst=(e)=>{
    this.setState({
          first:e.target.value
    });
   }
   updateSecond=(e)=>{
    this.setState({
      second:e.target.value
    });
   }*/
     UniHandler=(e)=>{
        this.setState({
        [e.target.name]:e.target.value
         });
     }
    render(){
          return(
            <>
                <input type="text" name="first" value={this.state.first} placeholder="Enter The First No" onChange={(e)=>{this.UniHandler(e)}}/><br/><br/>

                <input type="text" name="second" value={this.state.second} placeholder="Enter The Second Num" onChange={(e)=>{this.UniHandler(e)}}/><br/><br/>

                <input type="button" name="" value="Get Addition"/><br/><br/>

                <h1>Addition is :{Number(this.state.first)+Number(this.state.second)}</h1>

            </>
          );
     }
}
export default App