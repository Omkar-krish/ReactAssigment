import React,{Component} from "react"
export default class Course extends Component{
    constructor(props){
        super(props);
    }
       render(){
          return(<>
               <h1>Student Course:{this.props.course}</h1>
            <h1>Student Fees :{this.props.fees} </h1>    
            <h1>Student Duration :{this.props.courseDuration} </h1>    
          </>);
         
       }
}