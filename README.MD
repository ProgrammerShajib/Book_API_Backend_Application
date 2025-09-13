# Book API: A Backend Application with Monitoring & Containerization

Welcome to the Book API project! This is a robust backend application designed to manage book and author data. It demonstrates a modern backend development workflow, combining Node.js with Express, PostgreSQL, Prisma ORM, and Docker for containerization. The project also integrates Prometheus and Grafana for monitoring and visualization, showcasing skills in observability and DevOps practices.

---

## 📚 Features

* [cite_start]**RESTful API:** Implements all core CRUD (Create, Read, Update, Delete) operations for managing authors and books[cite: 1, 2].
* [cite_start]**Database Management:** Uses **PostgreSQL** as the relational database and **Prisma ORM** for a type-safe and intuitive database access layer[cite: 2, 3].
* **Microservices Architecture:** The application logic is separated into distinct services (e.g., `bookServices.js` and `authorServices.js`), promoting a clean, scalable, and maintainable codebase.
* [cite_start]**Containerization:** The entire application stack (API, database, Prometheus, Grafana) is containerized using **Docker** and orchestrated with **Docker Compose**, ensuring a consistent and reproducible development environment[cite: 1].
* **Monitoring & Observability:**
    * [cite_start]**Prometheus** is used for collecting and storing metrics from the Express API[cite: 1, 2].
    * [cite_start]**Grafana** is integrated to visualize these metrics on a dashboard, providing insights into API performance and health[cite: 1].

---

## 🚀 Technologies Used

* **Backend:** Node.js, Express.js
* **Database:** PostgreSQL
* **ORM:** Prisma
* **Containerization:** Docker, Docker Compose
* **Monitoring:** Prometheus, Grafana
* **Development Tools:** Nodemon

---

## 🔧 Getting Started

These instructions will get you a copy of the project up and running on your local machine.

### Prerequisites

You need to have **Docker** and **Docker Compose** installed on your system.

* [Install Docker](https://docs.docker.com/get-docker/)

### Installation and Setup

1.  **Clone the repository:**
    ```bash
    git clone <your-repository-url>
    cd <your-project-directory>
    ```

2.  **Start the containers:**
    The `docker-compose.yml` file will build the application image, create the necessary containers, and set up the database, Prometheus, and Grafana.

    ```bash
    docker-compose up --build
    ```

    * [cite_start]The application will be accessible at `http://localhost:3000`[cite: 1].
    * [cite_start]The PostgreSQL database will be running on port `5455`[cite: 1].
    * [cite_start]Prometheus will be available at `http://localhost:9090`[cite: 1].
    * [cite_start]Grafana will be available at `http://localhost:3001` with default credentials (`admin/admin`)[cite: 1].

3.  **Run Prisma Migrations:**
    [cite_start]Once the containers are up, you'll need to run the database migrations to set up the tables defined in `schema.prisma`[cite: 2, 3].

    ```bash
    docker-compose exec app npx prisma migrate deploy
    ```

---

## 💡 Project Structure

        .
        └── prisma/
        ├── .env
        ├── docker-compose.yml
        ├── Dockerfile
        ├── prometheus.yml
        ├── src/
        │   ├── server.js
        │   ├── services/
        │   │   ├── authorServices.js
        │   │   └── bookServices.js
        │   ├── routes/
        │   │   ├── authorRoutes.js
        │   │   └── bookRoutes.js
        │   └── controllers/
        │       ├── authorController.js
        │       └── bookController.js
        └── prisma/
        └── schema.prisma

The project uses a standard MVC-like structure, with a clear separation of concerns.

* **`controllers/`**: Handles incoming requests and sends responses.
* **`services/`**: Contains the business logic and Prisma database interactions.
* **`routes/`**: Defines the API endpoints.
* [cite_start]**`prisma/schema.prisma`**: Defines the database schema, including the `Book` and `Author` models with a one-to-many relationship[cite: 2, 3].

---

## 🛣️ API Endpoints

### Authors

* `POST /authors`: Create a new author.
* `GET /authors`: Fetch all authors.
* `GET /authors/:id`: Fetch a single author and their books.
* `DELETE /authors/:id`: Delete an author.

### Books

* `POST /books`: Add a new book.
* `GET /books`: Fetch all books.
* `GET /books/:id`: Fetch a single book.
* `PUT /books/:id`: Update a book's title.
* `DELETE /books/:id`: Delete a book.

---

## 🚀 Future Improvements

* **Authentication & Authorization:** Implement user authentication (e.g., JWT) to secure API endpoints and control access.
* **Input Validation:** Add robust input validation to all API endpoints to prevent invalid data from being processed.
* **Error Handling:** Implement a more centralized and expressive error-handling middleware.
* **Testing:** Add unit and integration tests using frameworks like Jest or Mocha to ensure code quality and prevent regressions.
* **Pagination & Filtering:** Enhance the `GET` endpoints to support pagination, sorting, and filtering for better performance with large datasets.
* **CI/CD Pipeline:** Set up a CI/CD pipeline with tools like GitHub Actions to automate testing and deployment.
* [cite_start]**Docker Optimization:** Use a multi-stage `Dockerfile` to create a smaller production image[cite: 1]. The current Dockerfile is a great start, but it can be optimized.