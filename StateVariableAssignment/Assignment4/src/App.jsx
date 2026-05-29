import React,{Component}from "react"
import "./App.css"
class App extends Component{
    constructor(){
       super()
       this.state={
         weight:"",
         height:""
       }
    }
    UniHandler=(e)=>{
       this.setState({
          [e.target.name]:e.target.value
       });
    }
    render(){
        return(<>
            <input type="text" name="weight" value={this.state.weight} placeHolder="Enter The Weight" onChange={(e)=>{this.UniHandler(e)}}/><br/><br/>
             <input type="text" name="height" value={this.state.height} placeHolder="Enter The height" onChange={(e)=>{this.UniHandler(e)}}/><br/><br/>
           <h1>BMI :{(Number(this.state.weight))/(Number(this.state.height)*Number(this.state.height))}</h1>
        </>
        );
    }
}
export default App