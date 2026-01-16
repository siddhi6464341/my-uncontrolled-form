import React ,{Component} from "react";

class UnControlledForm extends React.Component{
    constructor(props){
         super(props);
        this.nameRef= React.createRef();
         this.emailRef= React.createRef();
        
        
    }
     handleSubmit=(e)=>{
         e.preventDefault();

         const name = this.nameRef.current.value;
         const email=this.emailRef.current.value;

         alert(`Name:${name}\nEmail:${email}`);
     };
    render(){
        return(
            <>
            <h2> This is Example of UnControlledForm!!!</h2>
            <form onSubmit={this.handleSubmit}>
             <input
              type="text"
              ref={this.nameRef}
              placeholder="Enter Your Name"
              className="form-control mb-2"/>


              <input
              type="Email"
              ref={this.emailRef}
              placeholder="Enter Youe Email"
              className="form-control mb-2"/>
              <button className="btn btn-primary">Submit</button>


            </form>
            </>
        )
    }
} 
export default UnControlledForm;