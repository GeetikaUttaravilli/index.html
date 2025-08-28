
const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const PORT = 5000;
app.use(bodyParser.urlencoded({ extended: true }));

app.post("/submit", (req, res) => {
  console.log("Form Data Received:");
  console.log(req.body);

  res.send("<h2>Form submitted successfully!</h2>");
});
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
