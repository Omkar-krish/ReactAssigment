import React,{Component} from "react"
import "./App.css"
class App extends Component
{
    constructor(){
      super();
      this.state={  
        p:"",
        r:"",
        t:""
      }
    }
    UpdateHandler=(e)=>{
       this.setState({
           [e.target.name]:e.target.value
       });
    }
 
                
          
   render(){
      return(
      <>
            <input type="text" name="p" value={this.state.p} placeHolder="Enter The Principle" onChange={(e)=>this. UpdateHandler(e)}/><br/>
             <input type="text" name="r" value={this.state.r} placeHolder="Enter The Rate" onChange={(e)=>this.UpdateHandler(e)}/><br/>
              <input type="text" name="t" value={this.state.t}placeHolder="Enter The Time" onChange={(e)=>this.UpdateHandler(e)}/><br/>
              
             <h1>Simple Interest :{(Number(this.state.p)*Number(this.state.r)*Number(this.state.t))/100}</h1>

             
          </>
         
      );
   }
}
export default App