const compression = require("compression");
const express = require("express");
const { default: helmet } = require("helmet");
const morgan = require("morgan");
const app = express();

//init middleware
app.use(morgan("dev")); // đầu ra dành cho dev
//app.use(morgan("combined")); // đầu ra dành cho production
app.use(helmet()); // bảo vệ các header
app.use(compression()); // nén dữ liệu trả về

//init db

//init routes
app.get("/", (req, res, next) => {
  const strCompress = "Welcome Everybody";
  return res.status(200).json({
    message: "Welcome Everybody",
    metadata: strCompress.repeat(1000),
  });
});

//handling errors

module.exports = app;
