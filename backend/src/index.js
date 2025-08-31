import express from 'express';

const app = express();
const PORT = process.env.PORT || 3001;

app.get('/', (req, res) => {
    res.send('Hello express');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
