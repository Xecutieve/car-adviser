import Error from "./Error";

function Cars({ cars, dispacth }) {
  return (
    <div className="cars-searched">
      <ul>
        {cars.Count === 0 && <Error />}
        {cars.Results.map((car, index) => {
          if (index <= 50) {
            return (
              <li key={index}>
                <div>
                  <span>{car.Make_Name} </span>
                  <span>{car.Model_Name}</span>
                </div>
                <button
                  onClick={() =>
                    dispacth({
                      type: "addCar",
                      payload: { make: car.Make_Name, model: car.Model_Name },
                    })
                  }
                >
                  +
                </button>
              </li>
            );
          }
          return null;
        })}
      </ul>
    </div>
  );
}

export default Cars;
