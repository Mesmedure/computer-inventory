import { useState } from "react";
import ComputerDetails from "./ComputerDetails";

function Computers() {
  const [listComputers, setListComputers] = useState([]);
  const [selectedComputer, setSelectedComputer] = useState(null);
  const updateComputers = () => {
    fetch(`http://localhost:3000/api/v1.0/computers`)
      .then((response) => response.json())
      .then((data) => {
        console.log("The data is there...");
        console.log(`data: ${JSON.stringify(data)}`);
        setListComputers(data);
      })
      .catch((error) => console.error("error :", error));
  };
  function delComputer(id) {
    fetch(`http://localhost:3000/api/v1.0/computers/${id}`, {
      method: "DELETE",
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Could not delete computer");
        } else alert("Computer deleted successfully");

        updateComputers();
      })
      .catch((error) => console.error("Error:", error));
  }
  function loadComputerDetails(id) {
    fetch(`http://localhost:3000/api/v1.0/computers/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Could not load computer details");
        }

        return response.json();
      })
      .then((data) => {
        setSelectedComputer(data);
      })
      .catch((error) => console.error("Error:", error));
  }
  return (
    <section className="computers-section">
      <div className="computers-header">
        <div>
          <h2>Your computers</h2>
          <p>Browse your computer inventory.</p>
        </div>

        <button
          type="button"
          className="primary-button"
          onClick={updateComputers}
        >
          Load computers
        </button>
      </div>

      <div className="table-container">
        <table className="computer-table">
          <thead>
            <tr>
              <th scope="col">Computer</th>
              <th scope="col">Type</th>
              <th scope="col">RAM</th>
              <th scope="col">Disk</th>
              <th scope="col">Year</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>

          <tbody>
            {listComputers.map((computer) => (
              <tr key={computer.cid}>
                <th scope="row">
                  <button 
                    type="button"
                    className="computer-name"
                    onClick={() => loadComputerDetails(computer.cid)}
                  >
                    {computer.brand} {computer.model}
                  </button>
                </th>

                <td>{computer.type}</td>
                <td>{computer.ram}</td>
                <td>{computer.disk}</td>
                <td>{computer.year}</td>
                <td>
                  <button
                    type="button"
                    className="delete-button"
                    onClick={() => delComputer(computer.cid)}
                  >
                    <span className="delete-label">Delete</span>
                    <span className="delete-icon" aria-hidden="true">
                      ×
                    </span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedComputer && (
        <ComputerDetails
          computer={selectedComputer}
          onClose={() => setSelectedComputer(null)}
        />
      )}
    </section>
  );
}
export default Computers;
