const fs = require("fs");
const path = require("path");
const http = require("http");
const url = require("url");
const express = require("express");

const app = express();
const PORT = 3000;


app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "/pages", "index.html"));
});
app.get("/about", (req, res) => {
  console.log(req.baseUrl)
  res.sendFile(path.join(__dirname, "/pages", "about.html"));
});
app.get("/contact-me", (req, res) => {
  res.sendFile(path.join(__dirname, "/pages", "contact-me.html"));
});

app.use((req, res, next) => {
  res.status(404).sendFile(path.join(__dirname, "/pages", "404.html"))
})

// const server = http.createServer((req, res) => {
//   const filePath = path.join(
//     __dirname,
//     "pages",
//     req.url === "/" ? "index.html" : req.url
//   );
//   fs.readFile(filePath, "utf8", (err, data) => {
//     if (err) {
//       if (err.code === "ENOENT") {
//         fs.readFile(
//           path.join(__dirname, "pages", "404.html"),
//           "utf8",
//           (err, data) => {
//             res.writeHead(200, { "Content-Type": "text/html" });
//             res.end(data);
//           }
//         );
//       } else {
//         res.writeHead(500, { "Content-Type": "text/html" });
//         res.end("<h1> Server Error</h1>");
//       }
//     } else {
//       res.writeHead(200, { "Content-Type": "text/html" });
//       res.end(data);
//     }
//   });
// });

app.listen(PORT, (error) => {
  if (error) throw error;
  console.log(`Project is running at ${PORT} port!`);
});
