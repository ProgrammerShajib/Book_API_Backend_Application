const bookServices = require('../services/bookServices');

exports.addBook = async (req, res) => {
  try {
    const { title, publishedDate, authorId } = req.body;
    const book = await bookServices.addBook(title, new Date(publishedDate), authorId);
    res.status(201).json({ book });
  } catch (error) {
    res.status(500).json({ Error: error.message });
  }
};

exports.getAllBooks = async (req, res) => {
  try {
    const books = await bookServices.getAllBooks();
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ Error: error.message });
    console.log(error);
  }
};

exports.getBooksById = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const book = await bookServices.getBookById(id);
    if (book) {
      res.status(200).json(book);
    } else {
      res.status(404).json({ message: 'Book not found' });
    }
  } catch (error) {
    res.status(500).json({ Error: error.message });
  }
};

exports.updateBooks = async (req, res) => {
  try {
    const { title } = req.body;
    const updatedBook = await bookServices.updateBook(parseInt(req.params.id), title);
    res.status(200).json(updatedBook);
  } catch (error) {
    res.status(500).json({ Error: error.message });
  }
};

exports.deleteBook = async (req, res) => {
  try {
    const deletedBook = await bookServices.deleteBook(parseInt(req.params.id));
    res.status(200).json({ message: `Book with id ${req.params.id} deleted`, book: deletedBook });
  } catch (error) {
    res.status(500).json({ Error: error.message });
  }
};
