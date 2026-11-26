function AddComputer() {
  const createNewComputer = (event) => {
    console.log("Form submitted");
    event.preventDefault();
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());
    console.log(data);

    fetch(`http://localhost:3000/api/v1.0/computers`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).catch((error) => console.error("error: ", error));
  };

  return (
    <div>
      <h3>New Computer:</h3>
      <form onSubmit={createNewComputer}>
        <input type="text" name="type" placeholder="Type" />
        <br />
        <input type="text" name="brand" placeholder="Brand" />
        <br />
        <input type="text" name="model" placeholder="Model" />
        <br />
        <input type="text" name="ram" placeholder="Ram" />
        <br />
        <input type="text" name="disk" placeholder="Disk" />
        <br />
        <input type="text" name="year" placeholder="Year" />
        <br />
        <button type="submit">Add New Computer</button>
      </form>
    </div>
  );
}
export default AddComputer;
