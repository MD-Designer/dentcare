import express from "express";
import "dotenv/config";
const app = express();
const PORT = process.env.PORT || 5000;
app.use(express.json());
app.get("/", (req, res) => {
    res.json({
        message: "Dental Appointment API is running!",
    });
});
app.listen(PORT, () => {
    console.log(`server is running on port: http://localhost:${PORT}`);
});
//# sourceMappingURL=server.js.map