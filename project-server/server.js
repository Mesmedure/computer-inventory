const express = require("express");
const Database = require("better-sqlite3");
const cors = require("cors");

const app = express();
const MYPORT = 3000;
const db = new Database("./company.db", { verbose: console.log });

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.send("Server is on");
});

//get all computers
app.get("/api/v1.0/computers/", (req, res) => {
  const computers = db.prepare(`SELECT * FROM Computer`).all();
  res.json(computers);
});

//get a computer
app.get("/api/v1.0/computers/:id", (req, res) => {
  console.log(`---> GET Computer with cid: ${req.params.id}`);
  const aComputer = db
    .prepare(`SELECT * FROM Computer WHERE cid = ?`)
    .get([req.params.id]);
  res.json(aComputer);
});

//create computer
app.post("/api/v1.0/computers", (req, res) => {
  const { type, brand, model, ram, disk, year } = req.body;
  console.log("---> ADD a computer: ", JSON.stringify(req.body));
  const theComputer = db
    .prepare(
      `Insert into Computer (type, brand, model, ram, disk, year, eid)
      Values (?, ?, ?, ?, ?, ?, ?)`,
    )
    .run([type, brand, model, ram, disk, year, null]);
  console.log("---> ADD a computer: ", JSON.stringify(theComputer));
  res.json(theComputer);
});

//delete computer
app.delete("/api/v1.0/computers/:id", (req, res) => {
  const result = db
    .prepare("DELETE FROM Computer WHERE cid = ?")
    .run([req.params.id]);

  res.json(result);
});

app.listen(MYPORT, () => {
  console.log(`The server is running on ${MYPORT}`);
});
