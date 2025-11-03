const express = require("express");

const app = express();
const PORT = process.env.PORT || 7676;

// GET / -> simple greeting
app.get("/", (req, res) => {
	res.json({ message: "Hello from Express!" });
});

// GET /status -> demo health/status endpoint
app.get("/status", (req, res) => {
	res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
	console.log(`Server listening on http://localhost:${PORT}`);
});
