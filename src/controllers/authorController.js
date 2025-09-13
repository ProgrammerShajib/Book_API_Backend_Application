const authorServices = require("../services/authorServices");

exports.addAuthorController = async (req, res) => {
  try {
    const { name } = req.body;
    const author = await authorServices.addAuthor(name);
    res.status(201).json(author);
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({ message: "Failed to add author", error: error.message });
  }
};
exports.fetchSingleAuthor = async (req, res) => {
  try {
    const singleAuthor = await authorServices.getSingleAuthor(
      parseInt(req.params.id)
    );
    res.status(201).json(singleAuthor);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to Fetch single author", error: error.message });
  }
};
exports.fetchAllAuthor = async (req, res) => {
  try {
    const allAuthor = await authorServices.getAllAuthor();
    res.status(201).json(allAuthor);
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({ message: "Failed to Fetch all author", error: error.message });
  }
};

exports.deleteAuthor = async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const deletedAuthor = await authorServices.deleteAuthor(id);
    res.status(200).json({
      message: "Author deleted successfully",
      deletedAuthor,
    });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({ message: "Failed to delete author", error: error.message });
  }
};
