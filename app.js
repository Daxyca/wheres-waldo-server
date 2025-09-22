import express from "express";

const app = express();

const PORT = 3000;
app.listen(PORT, (err) => {
  if (err) {
    console.error(err);
  }
  console.log("App listening at PORT", PORT);
});
