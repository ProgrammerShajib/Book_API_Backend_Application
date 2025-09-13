const  express = require('express');
const  authorController  = require('../controllers/authorController');

const router = express.Router();

router.post("/add-author", authorController.addAuthorController);
router.get("/all-author", authorController.fetchAllAuthor);
router.get("/:id", authorController.fetchSingleAuthor);
router.delete("/:id", authorController.deleteAuthor);

module.exports = router;