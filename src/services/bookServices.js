const {PrismaClient} = require('../generated/prisma');

const prisma = new PrismaClient()

async function addBook(title, publishedDate, authorId) {
  try {
      const newlyCreatedBook = await prisma.book.create({
        data: {
          title,
          publishedDate,
          author: {
            connect: {id: authorId},
          },
        },
        include: {author: true},
      });
      return newlyCreatedBook;
  } catch (error) {
    console.error(error);
    throw error;
  }
}


async function getAllBooks(params) {
  try {
    const books = await prisma.book.findMany({
      include: {author: true}
    })
    return books;
  } catch (error) {
    throw error
  }
}


async function  getBookById(id) {
  try {
    const book = await prisma.book.findUnique({
      where: {id},
      include: {author: true}
    })

    if(!book){
      throw new Error(`Book with id{id} not found`)
    }

    return book;
  } catch (error) {
    throw error;
  }
}

async function updateBook(id, newTitle) {
  try {
     const book = await prisma.book.findUnique({
      where: {id},
      include: {author: true}
    })

    if(!book){
      throw new Error(`Book with id${id} not found`)
    }

    const updatedBook = await prisma.book.update({
      where: {id},
      data: {
        title: newTitle
      },
      include: {
        author: true
      }
    })
    return updatedBook;

    // using transaction
    // const updatedBookbytransaction = await prisma.$transaction(async(prisma)=>{
    //   const book = await prisma.book.findUnique({where: {id}})
    //   if(!book){
    //     throw new Error(`Book with id ${id} not found`);
    //   }

    //   return prisma.book.update({
    //     where: {id},
    //     data: {
    //       title: newTitle
    //     },
    //     include: {
    //       author: true,
    //     },
    //   });
    // });
    // return updatedBookbytransaction;
  } catch (error) {
    throw error;
  }
}

async function deleteBook(id) {
  try {
    const deletedBook = await prisma.book.delete({
      where: {id},
      include: {author: true},
    })
    return deletedBook;
  } catch (error) {
    console.log(error)
    throw error;
  }
}


module.exports = {addBook, getAllBooks, getBookById,updateBook, deleteBook}