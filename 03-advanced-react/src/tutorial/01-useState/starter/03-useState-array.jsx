import { data } from "../../../data";
import React from "react";

const UseStateArray = () => {
  const [people, setPeople] = React.useState(data);
  return <h2>useState array example</h2>;
};

export default UseStateArray;
