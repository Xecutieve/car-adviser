import { useEffect, useReducer, useState } from "react";
import Cars from "./Cars.js";
import Title from "./Title.js";
import Loader from "./Loader.js";
import AddedCars from "./AddedCars.js";
import Error from "./Error.js";

const initalState = {
  cars: [],
  addedCars: [],
  status: "loading",
  error: null,
};

function reducer(state, action) {
  switch (action.type) {
    case "ready":
      return { ...state, cars: action.payload, status: "ready" };
    case "addCar":
      return { ...state, addedCars: [...state.addedCars, action.payload] };
    default:
      throw new Error("Something is wrong!");
  }
}

function App() {
  const [state, dispacth] = useReducer(reducer, initalState);
  const [input, setInput] = useState("Honda");

  function inputHandler(e) {
    if (e.target.value < 3) return;

    setInput(e.target.value);
  }
  useEffect(
    function () {
      fetch(
        `https://vpic.nhtsa.dot.gov/api/vehicles/getmodelsformake/${input}?format=json`
      )
        .then((res) => res.json())
        .then((data) => dispacth({ type: "ready", payload: data }));
    },
    [dispacth, input]
  );

  return (
    <div>
      <Title />
      <div className="lists">
        <div className="car-list">
          <input type="text" className="input" onChange={inputHandler}></input>
          {state.status === "loading" && <Loader />}
          {state.status === "ready" && (
            <Cars cars={state.cars} dispacth={dispacth} />
          )}
        </div>
        <div>
          <AddedCars />
        </div>
      </div>
    </div>
  );
}

export default App;
