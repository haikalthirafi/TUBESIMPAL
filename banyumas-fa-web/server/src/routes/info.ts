import { Router } from 'express';

const router = Router();

// Route to get general information about the Banyumas Football Association
router.get('/', (req, res) => {
    res.json({
        name: "Banyumas Football Association",
        established: 1990,
        location: "Banyumas, Indonesia",
        description: "The Banyumas Football Association is dedicated to promoting and developing football in the Banyumas region."
    });
});

export default router;