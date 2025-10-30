import express from "express";

const app = express();

app.get("/health", (req, res) => {
  res.status(200).json({
    message: "OK",
    time: new Date(),
  });
});

export { app };
export default app;
