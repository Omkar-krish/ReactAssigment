import React,{Component} from "react"
import ComponentDesc from "./ComponetDesc"
class MainComponent extends Component{
      constructor(props){
        super(props);
      }
      render(){
         return(<>
               <ComponentDesc name="Mobile" price={2500} rating={9}/>
                <ComponentDesc name="Laptop" price={75000} rating={6}/>
                 <ComponentDesc name="Pen" price={100} rating={4}/>
         </>); 
      }
}
export default MainComponent