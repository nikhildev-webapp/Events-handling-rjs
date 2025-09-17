import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [form, setForm] = useState({})

  const handleClick = () => {
    alert("the button was clicked")
  }
  const over = () => {
    console.log("The mouse is over")
  }
  const handleChange = (e) => {
    // setName(e.target.value)
    setForm({...form, [e.target.name]:e.target.value})
    console.log(form)
  }
  
  return (
    <>
      <div className="button">
        <button onClick={handleClick}>ClickMe</button>
      </div>
      <div onMouseOver={over}>HoverMe</div>

      <input type="text" name='email' value={form.email?form.email:"" } onChange={handleChange} />
      <input type="text" name='phone' value={form.phone?form.phone:"" } onChange={handleChange} /> 
    </>
  );
}

export default App;
