const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.json({
    status: "ok",
  });
});

// app.post("/add", (request, response) => {
//   // data processed
//   const { a, b } = request.body;

//   if (!a || !b) {
//     return response.status(400).json({
//       message: "keys not provided",
//     });
//   } else {
//     const result = a + b;
//     // returned result
//     response.status(200).json({
//       result: result,
//     });
//   }
// });

// app.post("/sub", (req, res) => {
//   const { x, y } = req.body;

//   if (!x || !y) {
//     return res.status(400).json({
//       message: "keys not provided",
//     });
//   } else {
//     const result = x - y;
//     res.json({
//       result: result,
//     });
//   }
// });

// app.post("/mul", (req, res) => {
//   const { x, y } = req.body;

//   if (!x || !y) {
//     return res.status(400).json({
//       message: "keys not provided",
//     });
//   } else {
//     const result = x * y;
//     res.json({
//       result: result,
//     });
//   }
// });

// app.post("/divide", (req, res) => {
//   const { x, y } = req.body;

//   if (!x || !y) {
//     return res.status(400).json({
//       message: "keys not provided",
//     });
//   } else {
//     const result = x / y;
//     res.json({
//       result: result,
//     });
//   }
// });


app.post("/calc", (req, res) => {
  const { a, b, op } = req.body;

  if (!a || !b || !op) {
    return res.status(400).json({
      message: "keys not provided",
    });
  } else {
    let result;
// start
    if (op === "add") {
      result = a + b;
    } else if (op === "sub") {
      result = a - b;
    } else if (op === "mul") {
      result = a * b;
    } else {
      result = a / b;
    }

    // end

    res.json({
      message: `result for ${op}`,
      result: result,
    });
  }
});

app.listen(PORT, () => {
  console.log("server is started at ", PORT);
});
