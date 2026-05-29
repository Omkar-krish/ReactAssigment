import React,{Component} from "react"
import Course from "./Course"
class Student1 extends Component{
       constructor(props){
              super(props)
       }
      render(){
         return(<>
             <h1>Student Name:{this.props.name}  </h1> 
             <Course course={this.props.course} courseDuration={this.props.courseDuration} fees={this.props.fees} ></Course>
         </>)
      }
}
export default Student1