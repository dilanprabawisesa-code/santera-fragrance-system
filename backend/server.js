const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const perfumeRoutes = require('./routes/perfumeRoutes');

const app = express();

/* Middleware */
app.use(cors());
app.use(express.json());

/* PENTING: Baris ini memberikan izin akses ke folder foto */
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

/* Routes */
app.use('/api/auth', authRoutes);
app.use('/api/perfumes', perfumeRoutes);

app.get("/", (req,res)=>{
    res.send("SANtera API running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});