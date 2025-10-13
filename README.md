## Project setup
locate .development.env and .production.env in root folder (the same level as package.json and Dockerfile)

## Development and deployment
FOR DEV: docker-compose --env-file .development.env -f docker-compose.development.yml up --build
FOR PROD: docker-compose --env-file .production.env -f docker-compose.production.yml up --build

## Connecting to DB in Docker Container
psql -h localhost -p ${PORT} -U ${POSTGRES_USER} -d ${POSTGRES_DB}

DEV EXAMPLE: psql -h localhost -p 5433 -U postgres -d my-news    

## Migrations

TO CREATE MIGRATION: npx sequelize-cli migration:generate --name migration_name

TO MIGRATE:
 1 step: docker exec -it nestjs_app /bin/sh
 2 step: npx sequelize-cli db:migrate



   