import React,{Component} from "react"
import "./ComponentDesc.css"
class ComponentDesc extends Component{

    constructor(props){
        super(props);
    }
    render(){
        return(
            <div className="Product">
                <h5>Product Name:{this.props.name}</h5>
                <h5>Product Price:{this.props.price}</h5>
                <h5>Product Rating:{this.props.rating}</h5>
            </div>
        );
    }
}
export default ComponentDesc;