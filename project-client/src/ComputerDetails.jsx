function ComputerDetails({ computer, onClose }) {
  return (
    <section className="computer-details">
      <h2>
        {computer.brand} {computer.model}
      </h2>

      <p>ID: {computer.cid}</p>
      <p>Type: {computer.type}</p>
      <p>RAM: {computer.ram}</p>
      <p>Disk: {computer.disk}</p>
      <p>Year: {computer.year}</p>

      <button type="button" onClick={onClose}>
        Close
      </button>
    </section>
  );
}

export default ComputerDetails;
