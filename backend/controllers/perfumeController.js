const Perfume = require('../models/Perfume');

exports.getPerfumes = async (req, res) => {
    try {
        const perfumes = await Perfume.getAll();
        res.json(perfumes || []);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getPerfumeById = async (req, res) => {
    try {
        const perfume = await Perfume.getById(req.params.id);
        if (!perfume) return res.status(404).json({ message: 'Perfume not found' });
        res.json(perfume);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.addPerfume = async (req, res) => {
    try {
        const { name, brand, price, stock, image_url } = req.body;
        
        let finalImageUrl = image_url || "";
        if (req.file) {
            finalImageUrl = `http://localhost:5000/uploads/${req.file.filename}`;
        }

        const data = {
            name: name || "",
            brand: brand || "",
            price: parseFloat(price) || 0,
            stock: parseInt(stock) || 0,
            image_url: finalImageUrl,
            category: req.body.category || "",
            description: req.body.description || ""
        };

        await Perfume.create(data);
        res.status(201).json({ message: 'Perfume added successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updatePerfume = async (req, res) => {
    try {
        const id = req.params.id;
        const oldPerfume = await Perfume.getById(id);
        if (!oldPerfume) return res.status(404).json({ message: 'Perfume not found' });

        const { name, brand, price, stock, image_url } = req.body;
        
        // Pilih gambar: file upload > link manual > gambar lama
        let finalImageUrl = oldPerfume.image_url;
        if (req.file) {
            finalImageUrl = `http://localhost:5000/uploads/${req.file.filename}`;
        } else if (image_url) {
            finalImageUrl = image_url;
        }

        const data = {
            name: name || oldPerfume.name,
            brand: brand || oldPerfume.brand,
            price: price !== undefined ? parseFloat(price) : oldPerfume.price,
            stock: stock !== undefined ? parseInt(stock) : oldPerfume.stock,
            image_url: finalImageUrl,
            category: req.body.category || oldPerfume.category,
            description: req.body.description || oldPerfume.description
        };

        await Perfume.update(id, data);
        res.json({ message: 'Perfume updated successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deletePerfume = async (req, res) => {
    try {
        await Perfume.delete(req.params.id);
        res.json({ message: 'Perfume deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};