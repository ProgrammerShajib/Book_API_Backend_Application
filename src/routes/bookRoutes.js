const  express = require('express');
const  bookController  = require(`../controllers/bookController`);

const router = express.Router();

router.post("/add-new-book", bookController.addBook);
router.get("/get-all-books", bookController.getAllBooks);
router.get("/:id", bookController.getBooksById);
router.put("/:id", bookController.updateBooks);
router.delete("/:id", bookController.deleteBook);
module.exports = router;