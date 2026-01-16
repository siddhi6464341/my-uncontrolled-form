import React from "react";


class MyHeader extends React.Component{
    render(){
        const mystyle={
        color:'yellow',
        padding:'15px',
        backgroundColor:'cyan',
        fontSize:'30px'
    }
    return(
        <>
        <h1 style={mystyle}>HELLO EVERYONE </h1>
        </>
    );
}

}
export default MyHeader;