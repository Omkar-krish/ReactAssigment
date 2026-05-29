import React,{Component} from "react"
import "./App.css"
class App extends Component{
    constructor(){
      super()
      this.state={
          obtMar:"",
          TotMar:""
      }
    }
    UniHandler=(e)=>{
        this.setState({
            [e.target.name]:e.target.value
        });
       
    }
  render(){
         return(<>
              <h1>Student Percentage Calculator</h1>
             <input type="text" name="obtMar" value={this.state.obtMar}placeHolder="Enter The Obtained Marks" onChange={(e)=>this.UniHandler(e)}/><br/>
             <input type="text" name="TotMar" value={this.state.TotMar}placeHolder="Enter The Total Marks" onChange={(e)=>this.UniHandler(e)}/><br/>

             <h1>
                Percentage is :
                {(Number(this.state.obtMar) / Number(this.state.TotMar)) * 100}
               %</h1>
         </>);

  }
}
export default App