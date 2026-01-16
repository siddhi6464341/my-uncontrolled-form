import logo from './logo.svg';
import './App.css';
import UnControlledForm from './UncontrolledForm';
import ControlledForm from './ControlledForm';
import HookFormDemo from './HookFormDemo';
import MyComponent from './MyComponents';
import MyHeader from './MyHeader';
import MyComponent1 from './MyComponent1';
import Mycomponent2 from './MyComponent2';
function App() {
  return (
    <div className='App' >
      <UnControlledForm/>
      <br/>
      <ControlledForm/>

      <br/>
      <HookFormDemo/>
<br/>
<MyComponent/>

<br/>

<MyComponent1/>
<br/>
<br/>
<MyHeader/>
<br/>
<Mycomponent2/>
      
    </div>
  );
}

export default App;
