const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const perfumeController = require('../controllers/perfumeController');
const authMiddleware = require('../middleware/authMiddleware');

/* Multer Config for Local Storage */
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage });

router.get('/', authMiddleware, perfumeController.getPerfumes);
router.get('/:id', authMiddleware, perfumeController.getPerfumeById);

/* Handle Add and Update with Optional Image Upload */
router.post('/', authMiddleware, upload.single('image'), perfumeController.addPerfume);
router.put('/:id', authMiddleware, upload.single('image'), perfumeController.updatePerfume);

router.delete('/:id', authMiddleware, perfumeController.deletePerfume);

module.exports = router;