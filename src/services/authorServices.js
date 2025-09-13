const { PrismaClient } = require("../generated/prisma");
const { all } = require("../routes/bookRoutes");

const prisma = new PrismaClient();

/**
 * Add a new author
 * @param {string} name - The author's name
 * @returns {Promise<Object>} The created author record
 */
async function addAuthor(name) {
  try {
    const newlyCreatedAuthor = await prisma.author.create({
      data: { name },
    });
    return newlyCreatedAuthor;
  } catch (error) {
    throw new Error(`Failed to add author: ${error.message}`);
  }
}
// fetch single author with their books by id 

async function getSingleAuthor(id) {
  try {
    const Author = await prisma.author.findUnique({
      where: {id: Number(id)},
      include:{
        books: true
      },
    });

    return Author;
  } catch (error) {
    throw new Error(`Failed to fetch author: ${error.message}`);
  }
}

// Fetch all Author
async function  getAllAuthor(params) {
  try {
    const allAuthor = await prisma.author.findMany();
    return allAuthor;
  } catch (error) {
     throw new Error(`Failed to fetch author: ${error.message}`);
  }
}

/**
 * Delete an author by ID
 * @param {number|string} id - The author's ID
 * @returns {Promise<Object>} The deleted author record (with books included)
 */
async function deleteAuthor(id) {
  try {
    const author = await prisma.author.findUnique({
      where: { id: Number(id) },
      include: { books: true },
    });

    if (!author) {
      throw new Error(`Author with id ${id} not found`);
    }

    const deletedAuthor = await prisma.author.delete({
      where: { id: Number(id) },
      include: { books: true },
    });

    return deletedAuthor;
  } catch (error) {
    throw new Error(`Failed to delete author with id ${id}: ${error.message}`);
  }
}



module.exports = { addAuthor, deleteAuthor, getAllAuthor,getSingleAuthor };
