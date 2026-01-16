import React,{Component} from "react";

class ControlledForm extends React.Component{
    constructor(props){
        super(props);

        this.state={
            name:"",
            email:" "
        }
    }
    handleChange=(e)=> {
       

        this.setState({ 
            [e.target.name]:e.target.value

        })
    }
    handlesubmit=(e)=>{
         e.preventDefault();
        console.log(this.state);
        alert(`Name:${this.state.name}\nEmail:${this.state.email}`);
        
    }
    render(){

        return(
            <>
             <form onSubmit={this.handlesubmit}>
             <input
              type="text"
             name="name"
             value={this.state.name}
             onChange={this.handleChange}
              placeholder="Enter Your Name"
              className="form-control mb-2"/>


              <input
              type="Email"
               name="email"
                value={this.state.email}
             onChange={this.handleChange}
              placeholder="Enter Youe Email"
              className="form-control mb-2"/>
              <button className="btn btn-primary">Submit</button>


            </form>


            </>
        )

    }
}
export default ControlledForm;