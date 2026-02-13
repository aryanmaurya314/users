import express, { json, urlencoded } from "express";
import apiRoutes from "./routes/index.js";

const PORT = +process.env.PORT || 8080;

const app = express();

app.use(json());
app.use(urlencoded({ extended: false }));

app.use("/", apiRoutes);

app.listen(PORT, () => {
  console.log("Server is running at http://localhost:" + PORT);
});
