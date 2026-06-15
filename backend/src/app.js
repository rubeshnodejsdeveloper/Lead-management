require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const app = express();

app.use(cors());

app.use(helmet());

app.use(morgan("dev"));

app.use(express.json());

app.use(
 "/api/auth",
 require("./routes/auth.routes")
);

app.use(
 "/api/leads",
 require("./routes/lead.routes")
);

app.use(
 "/api/dashboard",
 require("./routes/dashboard.routes")
);

module.exports = app;