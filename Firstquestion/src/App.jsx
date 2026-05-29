import React,{Component} from "react"
import Student1 from "./Student1"
class App extends Component{
    render(){

      return(<>
         <Student1 name="Ram" course="JavaFullStack"
         courseDuration="6 Month" fees={40000}/>
      </>);
    }
}
export default App