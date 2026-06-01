/*import React from "react";
import Home from "./Home";
import About from"./About";
import Login from "./Login";
import Service from "./Service"
import "./App.css"
import { BrowserRouter, Routes, Route,Link} from "react-router-dom";

class App extends React.Component{
    render(){
        return<>
          <BrowserRouter>
            <Link to="/" className="nav" >Home</Link>
            <Link to="/About" className="nav">About</Link>
            <Link to="/login" className="nav">Login</Link>
            <Link to="/service" className="nav">Service</Link>
             <Routes>
               <Route path="/" element={<Home/>}/>
                <Route path="/About" element={<About/>}/>
                 <Route path="/login" element={<Login/>}/>
                 <Route path="/service" element={<Service/>}/>
             </Routes>
          </BrowserRouter>
        </>
    }
}
export default App;*/

// Use State

import React from "react"

class App extends React.Component
{
     constructor()
     {
        super();
        this.state=
        {
           student:[
            {id:1,name:"Omkar",present: true},
            {id:2,name:"Vishal",present: false},
            {id:3,name:"Shyam",present: true},
            {id:4,name:"GhyanShyam",present: true}
           ]
        }
     }
     ToggleStudent=(id)=>{
        const updatStudent=this.state.student.map((s)=>{
           return s.id===id?{...s,present: !s.present}:s
        });
     
      this.setState({
            student:updatStudent
      }); 
    } 
     
    render() {
        const totalStd=this.state.student.length;
        const PresenStd=this.state.student.filter((s)=>{
           return s.present
        }).length;
        const AbsentStd=totalStd-PresenStd;
    return (
      <>
         <h3>Total Student :{totalStd}</h3>
         <h3>Present Student:{PresenStd}</h3>
         <h3>Absent Student:{AbsentStd}</h3>
        {this.state.student.map((s) => (
          <div key={s.id}>
            <h3>{s.name}</h3>
            <p>{s.present ? "Present" : "Absent"}</p>

            <button onClick={() => this.ToggleStudent(s.id)}>
              Toggle Attendance
            </button>
          </div>
        ))}
      </>
    );
  }
}

export default App;