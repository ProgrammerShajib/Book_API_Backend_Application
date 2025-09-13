Docker setup step by step

Now i am setting up my node.js project in the docker

so first i make some file out of source folder

1.  create a file name "Dockerfile" and put this code

    "FROM node:18

        WORKDIR /usr/src/app

        COPY package*.json ./

        RUN npm install

        COPY . .

        EXPOSE 3000

        CMD [ "node", "src/server.js" ]

        "

2.  create a file name docker-compose.yml file and put this code

        "services:
          database:
            image: postgres:17
            container_name: postgres_db
            restart: always
            environment:
              POSTGRES_USER: postgres
              POSTGRES_PASSWORD: sajib
              POSTGRES_DB: prisma-with-postgres
            ports:
              - "5455:5432"  # host:container
            volumes:
              - postgres_data:/var/lib/postgresql/data

          app:
            build: .
            container_name: express_api
            depends_on:
              - database
            environment:
              - DATABASE_URL=postgresql://postgres:sajib@database:5432/prisma-with-postgres?schema=public
            ports:
              - "3000:3000"
            volumes:
              - .:/usr/src/app
              - /usr/src/app/node_modules
            command: ["sh", "-c", "npx prisma generate && node src/server.js"]

        volumes:
          postgres_data:"

3.  create a file name .dockerignore and put this code

        "node_modules
        npm_debug.log
        .env"


              now go to the terminal and run this command "docker-compose up -d --build" it will create the file now and show this in terminal

    {

            docker-compose up -d --build
            [+] Running 15/15
            ✔ database Pulled                                                                                                                116.2s
            Compose can now delegate builds to bake for better performance.
            To do so, set COMPOSE_BAKE=true.
            [+] Building 949.9s (11/11) FINISHED                                                                                docker:desktop-linux
            => [app internal] load build definition from Dockerfile                                                                            0.1s
            => => transferring dockerfile: 183B                                                                                                0.0s
            => [app internal] load metadata for docker.io/library/node:18                                                                      9.7s
            => [app internal] load .dockerignore                                                                                               0.1s
            => => transferring context: 75B                                                                                                    0.0s
            => [app 1/5] FROM docker.io/library/node:18@sha256:c6ae79e38498325db67193d391e6ec1d224d96c693a8a4d943498556716d3783              230.0s
            => => resolve docker.io/library/node:18@sha256:c6ae79e38498325db67193d391e6ec1d224d96c693a8a4d943498556716d3783                    0.1s
            => => sha256:461077a72fb7fe40d34a37d6a1958c4d16772d0dd77f572ec50a1fdc41a3754d 446B / 446B                                          1.6s
            => => sha256:3697be50c98b9d071df4637e1d3491d00e7b9f3a732768c876d82309b3c5a145 1.25MB / 1.25MB                                      6.6s
            => => sha256:c6b30c3f16966552af10ac00521f60355b1fcfd46ac1c20b1038587e28583ce7 45.68MB / 45.68MB                                  156.4s
            => => sha256:cda7f44f2bddcc4bb7514474024b3f3705de00ddb6355a33be5ac7808e5b7125 3.32kB / 3.32kB                                      2.9s
            => => sha256:e23f099911d692f62b851cf49a1e93294288a115f5cd2d014180e4d3684d34ab 211.36MB / 211.36MB                                206.6s
            => => sha256:37927ed901b1b2608b72796c6881bf645480268eca4ac9a37b9219e050bb4d84 24.02MB / 24.02MB                                  166.6s
            => => sha256:79b2f47ad4443652b9b5cc81a95ede249fd976310efdbee159f29638783778c0 64.40MB / 64.40MB                                  158.9s
            => => sha256:3e6b9d1a95114e19f12262a4e8a59ad1d1a10ca7b82108adcf0605a200294964 48.49MB / 48.49MB                                   13.1s
            => => extracting sha256:3e6b9d1a95114e19f12262a4e8a59ad1d1a10ca7b82108adcf0605a200294964                                           4.8s
            => => extracting sha256:37927ed901b1b2608b72796c6881bf645480268eca4ac9a37b9219e050bb4d84                                           1.8s
            => => extracting sha256:79b2f47ad4443652b9b5cc81a95ede249fd976310efdbee159f29638783778c0                                           6.4s
            => => extracting sha256:e23f099911d692f62b851cf49a1e93294288a115f5cd2d014180e4d3684d34ab                                          15.3s
            => => extracting sha256:cda7f44f2bddcc4bb7514474024b3f3705de00ddb6355a33be5ac7808e5b7125                                           0.0s
            => => extracting sha256:c6b30c3f16966552af10ac00521f60355b1fcfd46ac1c20b1038587e28583ce7                                           5.5s
            => => extracting sha256:3697be50c98b9d071df4637e1d3491d00e7b9f3a732768c876d82309b3c5a145                                           0.1s
            => => extracting sha256:461077a72fb7fe40d34a37d6a1958c4d16772d0dd77f572ec50a1fdc41a3754d                                           0.1s
            => [app internal] load build context                                                                                               1.8s
            => => transferring context: 22.62MB                                                                                                1.7s
            => [app 2/5] WORKDIR /usr/src/app                                                                                                  1.6s
            => [app 3/5] COPY package*.json ./                                                                                                 0.3s
            => [app 4/5] RUN npm install                                                                                                     654.3s
            => [app 5/5] COPY . .                                                                                                              1.0s
            => [app] exporting to image                                                                                                       51.8s
            => => exporting layers                                                                                                            40.7s
            => => exporting manifest sha256:457c7b179dcdaaaa9b0eecd59a1d2dab1127cda953eef9e559b41455059df5f8                                   0.0s
            => => exporting config sha256:e93c4d446ac43b7d798affa4be7feed34c45d95299dbd2e6244240c81f7d9233                                     0.0s
            => => exporting attestation manifest sha256:d5f51fe56da1d33441c4e8003473c8ed2c7a07acf1ca71e3f579e7a419d6a074                       0.1s
            => => exporting manifest list sha256:5364fbf3c6021cb459d59742a213a6b9367ccbede655f281f9d7e559ef1854c1                              0.0s
            => => naming to docker.io/library/prisma-app:latest                                                                                0.0s
            => => unpacking to docker.io/library/prisma-app:latest                                                                            10.8s
            => [app] resolving provenance for metadata file                                                                                    0.1s
            [+] Running 5/5
            ✔ app                            Built                                                                                             0.0s
            ✔ Network prisma_default         Created                                                                                           0.2s
            ✔ Volume "prisma_postgres_data"  Created                                                                                           0.0s
            ✔ Container postgres_db          Started                                                                                          12.8s
            ✔ Container express_api          Started                                                                                           9.8s
            PS C:\Users\Shajib Barua\Desktop\prisma>

}

4.  now run this command and check the = "docker ps " it will show up this data

        PS C:\Users\Shajib Barua\Desktop\prisma> docker ps
        CONTAINER ID   IMAGE         COMMAND                  CREATED         STATUS         PORTS                    NAMES
        9300589ba03e   prisma-app    "docker-entrypoint.s…"   5 minutes ago   Up 4 minutes   0.0.0.0:3000->3000/tcp   express_api
        528ba8b32450   postgres:17   "docker-entrypoint.s…"   5 minutes ago   Up 5 minutes   0.0.0.0:5455->5432/tcp   postgres_db
        PS C:\Users\Shajib Barua\Desktop\prisma>

5.  Now run this command to generate the prisma in docker

        docker exec -it express_api npx prisma generate

        and it will show this result to you

        Environment variables loaded from .env
        Prisma schema loaded from prisma/schema.prisma
        ┌─────────────────────────────────────────────────────────┐
        │  Update available 6.14.0 -> 6.15.0                      │
        │  Run the following to update                            │
        │    npm i --save-dev prisma@latest                       │
        │    npm i @prisma/client@latest                          │
        └─────────────────────────────────────────────────────────┘

        ✔ Generated Prisma Client (v6.14.0) to ./src/generated/prisma in 699ms

        Start by importing your Prisma Client (See: https://pris.ly/d/importing-client)

        Tip: Interested in query caching in just a few lines of code? Try Accelerate today! https://pris.ly/tip-3-accelerate

        PS C:\Users\Shajib Barua\Desktop\prisma>

6.  Now run this command to migrate the file =
    docker exec -it express_api npx prisma migrate dev --name init

         and it will give this result


         Environment variables loaded from .env
         Prisma schema loaded from prisma/schema.prisma
         Datasource "db": PostgreSQL database "prisma-with-postgres", schema "public" at "database:5432"

         Applying migration `20250827065317_init`
         Applying migration `20250829015042_author`
         Applying migration `20250829055124_delete`

         The following migration(s) have been applied:

         migrations/
           └─ 20250827065317_init/
             └─ migration.sql
           └─ 20250829015042_author/
             └─ migration.sql
           └─ 20250829055124_delete/
             └─ migration.sql

         Your database is now in sync with your schema.

         ✔ Generated Prisma Client (v6.14.0) to ./src/generated/prisma in 703ms


         PS C:\Users\Shajib Barua\Desktop\prisma>

7.Now to check the database structure run this command =
docker exec -it express_api npx prisma db pull

        Environment variables loaded from .env
        Prisma schema loaded from prisma/schema.prisma
        Datasource "db": PostgreSQL database "prisma-with-postgres", schema "public" at "database:5432"

        ✔ Introspected 2 models and wrote them into prisma/schema.prisma in 366ms

        Run prisma generate to generate Prisma Client.

        PS C:\Users\Shajib Barua\Desktop\prisma>

8.to see the docker logs run this command = docker logs express_api

        Environment variables loaded from .env
        Prisma schema loaded from prisma/schema.prisma

        ✔ Generated Prisma Client (v6.14.0) to ./src/generated/prisma in 1.23s

        Start by importing your Prisma Client (See: https://pris.ly/d/importing-client)

        Tip: Need your database queries to be 1000x faster? Accelerate offers you that and more: https://pris.ly/tip-2-accelerate

        [dotenv@17.2.1] injecting env (1) from .env -- tip: 🔐 prevent building .env in docker: https://dotenvx.com/prebuild
        Server is now running at port 3000
        PS C:\Users\Shajib Barua\Desktop\prisma>

9.if you see any error while doing project then you need to stop the container so do that you need to run this command = docker-compose down

        and it will down the container and show this
        [+] Running 3/3
        ✔ Container express_api   Removed                                                                                                 11.0s
        ✔ Container postgres_db   Removed                                                                                                  1.0s
        ✔ Network prisma_default  Removed                                                                                                  0.8s
        PS C:\Users\Shajib Barua\Desktop\prisma>

10. to run the container again run this command =
    docker-compose up -d --build

            Compose can now delegate builds to bake for better performance.
            To do so, set COMPOSE_BAKE=true.
            [+] Building 10.9s (11/11) FINISHED                                                                                 docker:desktop-linux
            => [app internal] load build definition from Dockerfile                                                                            0.0s
            => => transferring dockerfile: 183B                                                                                                0.0s
            => [app internal] load metadata for docker.io/library/node:18                                                                      2.6s
            => [app internal] load .dockerignore                                                                                               0.0s
            => => transferring context: 75B                                                                                                    0.0s
            => [app internal] load build context                                                                                               1.8s
            => => transferring context: 18.95MB                                                                                                1.8s
            => [app 1/5] FROM docker.io/library/node:18@sha256:c6ae79e38498325db67193d391e6ec1d224d96c693a8a4d943498556716d3783                0.1s
            => => resolve docker.io/library/node:18@sha256:c6ae79e38498325db67193d391e6ec1d224d96c693a8a4d943498556716d3783                    0.1s
            => CACHED [app 2/5] WORKDIR /usr/src/app                                                                                           0.0s
            => CACHED [app 3/5] COPY package*.json ./                                                                                          0.0s
            => CACHED [app 4/5] RUN npm install                                                                                                0.0s
            => [app 5/5] COPY . .                                                                                                              0.8s
            => [app] exporting to image                                                                                                        5.4s
            => => exporting layers                                                                                                             4.6s
            => => exporting manifest sha256:0b2d6fbd0bbc105660d340b56002df48bf839894ed08a73699adf9082f1b441a                                   0.0s
            => => exporting config sha256:3707c57ab34b62e9805700d5dc74db285a7cafdd9ef482bf549d0e3e8b3a66fc                                     0.0s
            => => exporting attestation manifest sha256:da7bcfe5ef4953d7ca7833e570c115e603b0b90939dd9a8e908a13c007cd8c68                       0.1s
            => => exporting manifest list sha256:be8e425bb2a89590b85fd7ca59891da708e6e1b3b930760eecfc5597fa2e6767                              0.0s
            => => naming to docker.io/library/prisma-app:latest                                                                                0.0s
            => => unpacking to docker.io/library/prisma-app:latest                                                                             0.6s
            => [app] resolving provenance for metadata file                                                                                    0.0s
            [+] Running 4/4
            ✔ app                     Built                                                                                                    0.0s
            ✔ Network prisma_default  Created                                                                                                  0.1s
            ✔ Container postgres_db   Started                                                                                                 19.0s
            ✔ Container express_api   Started                                                                                                 19.0s
            PS C:\Users\Shajib Barua\Desktop\prisma>

11. Now we will use Promitheus client for our node.js project.Prometheus is an open-source monitoring tool that collects and stores system or application metrics (like CPU, memory, requests) so you can analyze and alert on them

For that we need to install a package named : prom-client that is the Promitheus node.js client or package

Now for install run this command = npm i prom-client

12. now create a file name = promitheus.yml and put this code there

        global
          scrape_interval: 5s


        scrape_configs:
          -job_name: express_api
          static_configs:
            -targets:["express_prisma_api:3000"]

13. Now go to the docker-compose.yml and put this code there

    prometheus:
    image: prom/prometheus:latest
    container_name: prometheus
    restart: always
    ports: - "9090:9090"
    volumes: - ./prometheus.yml:/etc/prometheus/prometheus.yml
    command: - --config.file=/etc/prometheus/prometheus.yml

14. Now go to the server.js file and update the code for connect to prometheus and also see the details of promql to see the status.

        require('dotenv').config();
        const express = require('express');
        const authRoutes = require('./routes/authorRoutes');
        const bookRoutes = require('./routes/bookRoutes');
        const promClient = require('prom-client');

        const app = express();
        app.use(express.json());

        // Prometheus registry
        const register = new promClient.Registry();
        promClient.collectDefaultMetrics({ register });

        // Custom counter metric
        const httpRequestCounter = new promClient.Counter({
          name: "http_requests_total",
          help: "Total number of HTTP requests",
          labelNames: ["method", "router", "status"],
        });
        register.registerMetric(httpRequestCounter);

        // Middleware to count requests
        app.use((req, res, next) => {
          res.on("finish", () => {
            httpRequestCounter.inc({
              method: req.method,
              router: req.route ? req.route.path : req.path,
              status: res.statusCode,
            });
          });
          next();
        });

        // Expose /metrics endpoint for Prometheus
        app.get('/metrics', async (req, res) => {
          try {
            res.set('Content-Type', register.contentType);
            res.end(await register.metrics());
          } catch (err) {
            res.status(500).end(err.message);
          }
        });

        // API routes
        app.use('/api/author', authRoutes);
        app.use('/api/book', bookRoutes);

        const PORT = process.env.PORT || 3000;
        app.listen(PORT, () => console.log(`Server is now running at port ${PORT}`));

15. Now down the docker run = docker-compose down

16. Now go to the docker-compose.yml and paste this code

            grafana:
                image: grafana/grafana:latest
                container_name: grafana
                restart: always
                ports:
                  - "3001:3000"
                volumes:
                  - grafana_data:/var/lib/grafana
                environment:
                  - GF_SECURITY_ADMIN_USER=admin
                  - GF_SECURITY_ADMIN_PASSWORD=admin
                  - GF_USERS_ALLOW_SIGN_UP=false
                depends_on:
                  - prometheus

    17.Now run the docker build in command = docker-compose up -d --build

17. Now go to the browser and open a port with 3001 like this = http://localhost:3001/
    Go to the connection and add the datasource in the Grafana .

    Note: Use the custom url in the Connection Prometheus server URL \* http://prometheus:9090/

    Now go to the bottom and click the button save and test

    then go to the dashboard section create a dashboard with a name and select a metrics and save the dashboard and see the matrics you build.
