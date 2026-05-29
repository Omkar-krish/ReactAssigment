import React,{Component} from "react"
import "./App.css"
class App extends Component{
  constructor(){
    super()
   this.state={
      CG:"",
      BY:""
   }
  }
  UpdateHandler=(e)=>{
     this.setState({
      [e.target.name]:e.target.value
   });
  }
  render(){
    return(<>
        <input type="text" name="CG" value={this.state.CG} placeHolder="Enter The Current Year" onChange={(e)=>this. UpdateHandler(e)}/><br/>
        <input type="text" name="BY" value={this.state.BY} placeHolder="Enter The Birth Year" onChange={(e)=>this. UpdateHandler(e)}/><br/>
          
        <h1>Age is :{Number(this.state.CG)-Number(this.state.BY)}</h1>
    </>);
  }
}
export default App