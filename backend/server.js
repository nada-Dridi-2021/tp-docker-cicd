const express -require("express");
const cors require("cors");
const app = express();
const PORT process.env. PORT || 3000;
//
CORS pour localhost ET conteneurs
app.use(cors({
origin: [
10
11
'http://localhost:8080',
'http://127.0.0.1:8080',
'http://localhost:*',
12
'http://backend // Pour tests internes
1,
methods: ['GET', 'POST', 'OPTIONS'],
45
allowedHeaders: ['Content-Type']
10
}));
17
app.get("/api", (req, res) => {
19
20
res.json({
message: "Hello from Backend!",
timestamp: new Date().toISOString(),
client: req.get('Origin') || 'unknown',
success: true
});
});
app.listen (PORT, () => {
28
console.log(' Backend on port ${PORT}');
});
