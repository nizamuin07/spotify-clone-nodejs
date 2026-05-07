# Spotify Clone

A full-featured Spotify clone built with HTML, CSS, JavaScript, Node.js, Express, and MySQL.

## Features

- User registration and login
- Browse and play songs
- Create and manage playlists
- Attractive UI with Bootstrap
- 100 sample songs

## Setup

1. Install Node.js and MySQL.

2. Clone or download the project.

3. Install dependencies:
   ```
   npm install
   ```

4. Set up the database:
   - Create a MySQL database named `spotify_clone`.
   - Run the SQL script in `database/schema.sql` to create tables.

5. Populate the database with sample songs:
   ```
   node populate.js
   ```

5. If you changed the database name, update `.env` with the correct `DB_NAME`. The project now also supports `DB_PORT`.

6. Initialize the schema in your configured database:
   ```
   npm run init-db
   ```

7. Start the server:
   ```
   npm start
   ```

7. Open your browser and go to `http://localhost:3000`.

## Note

Audio files and cover images are placeholders. In a real application, you would need to provide actual media files.