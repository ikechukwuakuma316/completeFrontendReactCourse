import { useState } from "react";

const UseStateBasics = () => {
  // console.log(useState(1));

  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
    setCount('pants');
  };

  return <div>
    <h2> You clicked {count} times</h2>
    <button type='button' onClick={handleClick} className='btn'>Increase</button>
  </div>;
};

export default UseStateBasics;