import app from "./app";

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log(`Issuance service is running on port ${PORT}`);
})