-- Insert 100 sample songs into the database

USE spotify_clone;

INSERT INTO songs (title, artist, album, genre, duration, file_path, cover_art) VALUES
('Song 1', 'Artist 1', 'Album 1', 'Pop', 180, 'assets/audio/song1.mp3', 'assets/images/cover1.jpg'),
('Song 2', 'Artist 2', 'Album 2', 'Rock', 200, 'assets/audio/song2.mp3', 'assets/images/cover2.jpg'),
-- ... continue up to 100
('Song 100', 'Artist 100', 'Album 100', 'Jazz', 250, 'assets/audio/song100.mp3', 'assets/images/cover100.jpg');