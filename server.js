const dotenv = require('dotenv');
const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');
const mysql = require('mysql2');
const bcrypt = require('bcryptjs');
const path = require('path');

dotenv.config();

const app = express();

const fallbackCover = 'https://via.placeholder.com/300x300.png?text=Spotify+Clone';
const sampleSongs = [
  {
    title: 'Tum Hi Ho',
    artist: 'Arijit Singh',
    album: 'Aashiqui 2',
    genre: 'Bollywood',
    duration: 254,
    file_path: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover_art: 'https://images.unsplash.com/photo-1511376777868-611b54f68947?auto=format&fit=crop&w=300&q=80'
  },
  {
    title: 'Galliyan',
    artist: 'Ankit Tiwari',
    album: 'Ek Villain',
    genre: 'Bollywood',
    duration: 195,
    file_path: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover_art: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=300&q=80'
  },
  {
    title: 'Channa Mereya',
    artist: 'Arijit Singh',
    album: 'Ae Dil Hai Mushkil',
    genre: 'Bollywood',
    duration: 240,
    file_path: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover_art: 'https://images.unsplash.com/photo-1495435229349-e86db7bfa013?auto=format&fit=crop&w=300&q=80'
  },
  {
    title: 'Agar Tum Saath Ho',
    artist: 'Alka Yagnik',
    album: 'Tamasha',
    genre: 'Bollywood',
    duration: 230,
    file_path: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    cover_art: 'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&w=300&q=80'
  }
];

const samplePlaylists = [
  {
    title: 'Top Hits',
    description: 'Latest trending music for your day.',
    cover_art: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80'
  },
  {
    title: 'Chill Vibes',
    description: 'Smooth and relaxing tracks for study and chill.',
    cover_art: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=400&q=80'
  },
  {
    title: 'Workout Boost',
    description: 'High energy beats to power your workout.',
    cover_art: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=400&q=80'
  }
];

function getSongsOrDefault(rows, preserveEmpty = false) {
  if (!rows) {
    return sampleSongs;
  }
  if (rows.length === 0) {
    return preserveEmpty ? [] : sampleSongs;
  }

  return rows.map((song) => ({
    title: song.title || 'Unknown Title',
    artist: song.artist || 'Unknown Artist',
    album: song.album || 'Unknown Album',
    genre: song.genre || 'Unknown Genre',
    duration: song.duration || 180,
    file_path: song.file_path || sampleSongs[0].file_path,
    cover_art: song.cover_art || fallbackCover
  }));
}

function getPlaylistsOrDefault(rows) {
  if (!rows || rows.length === 0) {
    return samplePlaylists.map((playlist, idx) => ({
      id: idx + 1,
      name: playlist.title,
      description: playlist.description,
      cover_art: playlist.cover_art,
      song_count: 0
    }));
  }

  return rows.map((playlist, idx) => ({
    id: playlist.id,
    name: playlist.name || 'Playlist',
    description: playlist.description || samplePlaylists[idx % samplePlaylists.length].description,
    cover_art: samplePlaylists[idx % samplePlaylists.length].cover_art || fallbackCover,
    song_count: playlist.song_count || 0
  }));
}

// Database connection
const db = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'spotify_clone'
});

db.connect((err) => {
  if (err) {
    console.error('MySQL connection error:', err.message);
    return;
  }
  console.log('Connected to MySQL database');
  seedPlaylists();
});

function seedPlaylists() {
  db.query('SELECT COUNT(*) AS count FROM playlists', (err, results) => {
    if (err) {
      console.error('Playlist seed check failed:', err.message);
      return;
    }

    if (results[0].count > 0) {
      return;
    }

    const playlistsToCreate = ['Bollywood Hits', 'Chill Vibes', 'Party Mix'];
    const playlistIds = [];
    let completed = 0;

    playlistsToCreate.forEach((name, index) => {
      db.query('INSERT INTO playlists (name, user_id) VALUES (?, NULL)', [name], (insertErr, insertResult) => {
        if (insertErr) {
          console.error('Playlist insert failed:', insertErr.message);
        } else {
          playlistIds[index] = insertResult.insertId;
        }

        completed += 1;
        if (completed === playlistsToCreate.length) {
          const songGroups = [
            [1, 2, 3, 4],
            [5, 6, 7, 8],
            [9, 10, 11, 12]
          ];

          playlistIds.forEach((playlistId, idx) => {
            if (!playlistId) return;
            const songsToAdd = songGroups[idx] || [];
            const values = songsToAdd.map((songId) => [playlistId, songId]);
            if (values.length > 0) {
              db.query('INSERT INTO playlist_songs (playlist_id, song_id) VALUES ?', [values], (psErr) => {
                if (psErr) {
                  console.error('Playlist songs seed failed:', psErr.message);
                }
              });
            }
          });
        }
      });
    });
  });
}

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(session({
  secret: 'spotify_clone_secret',
  resave: false,
  saveUninitialized: true
}));
app.use(express.static(path.join(__dirname, 'public')));

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Routes
app.get('/', (req, res) => {
  db.query('SELECT * FROM songs LIMIT 4', (songErr, songs) => {
    db.query('SELECT p.id, p.name, COUNT(ps.song_id) AS song_count FROM playlists p LEFT JOIN playlist_songs ps ON p.id = ps.playlist_id GROUP BY p.id LIMIT 3', (playlistErr, playlists) => {
      if (songErr) console.error('Homepage song query error:', songErr.message);
      if (playlistErr) console.error('Homepage playlist query error:', playlistErr.message);

      res.render('index', {
        songs: getSongsOrDefault(songErr ? null : songs),
        playlists: getPlaylistsOrDefault(playlistErr ? null : playlists)
      });
    });
  });
});

// LOGIN PAGE
app.get('/login', (req, res) => {
  res.render('login', { error: null });
});

// LOGIN POST
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  db.query(
    'SELECT * FROM users WHERE email = ? OR name = ?',
    [username, username],
    (err, results) => {
      if (err) {
        console.error(err);
        return res.render('login', { error: 'Database error' });
      }

      if (results.length > 0) {
        const user = results[0];
        bcrypt.compare(password, user.password, (err, match) => {
          if (err) {
            console.error(err);
            return res.render('login', { error: 'Login failed' });
          }
          if (match) {
            req.session.userId = user.id;
            req.session.username = user.name;
            return res.redirect('/home');
          }

          // Fallback for plain-text passwords stored in the database.
          if (password === user.password) {
            bcrypt.hash(password, 10, (hashErr, hash) => {
              if (hashErr) {
                console.error('Password rehash error:', hashErr.message);
              } else {
                db.query('UPDATE users SET password = ? WHERE id = ?', [hash, user.id], (updateErr) => {
                  if (updateErr) console.error('Password upgrade failed:', updateErr.message);
                });
              }
            });

            req.session.userId = user.id;
            req.session.username = user.name;
            return res.redirect('/home');
          }

          return res.render('login', { error: 'Invalid credentials' });
        });
      } else {
        res.render('login', { error: 'User not found' });
      }
    }
  );
});

// REGISTER PAGE
app.get('/register', (req, res) => {
  res.render('register', { error: null });
});

// REGISTER POST
app.post('/register', (req, res) => {
  const { username, email, password } = req.body;
  const name = username;

  bcrypt.hash(password, 10, (err, hash) => {
    if (err) {
      console.error(err);
      return res.render('register', { error: 'Error hashing password' });
    }

    db.query(
      'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
      [name, email, hash],
      (err) => {
        if (err) {
          console.error('Register DB error:', err.message);
          const message = err.code === 'ER_DUP_ENTRY'
            ? 'Name or email already exists'
            : 'Registration failed';
          return res.render('register', { error: message });
        }
        res.redirect('/login');
      }
    );
  });
});

// HOME
app.get('/home', (req, res) => {
  if (!req.session.userId) {
    return res.redirect('/login');
  }

  const search = req.query.search ? req.query.search.trim() : '';
  const sql = search
    ? 'SELECT * FROM songs WHERE title LIKE ? OR artist LIKE ? LIMIT 50'
    : 'SELECT * FROM songs LIMIT 50';
  const params = search ? [`%${search}%`, `%${search}%`] : [];

  db.query(sql, params, (songErr, songs) => {
    db.query('SELECT p.id, p.name, COUNT(ps.song_id) AS song_count FROM playlists p LEFT JOIN playlist_songs ps ON p.id = ps.playlist_id GROUP BY p.id LIMIT 5', (playlistErr, playlists) => {
      if (songErr) console.error('Home song query error:', songErr.message);
      if (playlistErr) console.error('Home playlist query error:', playlistErr.message);

      res.render('home', {
        username: req.session.username,
        songs: getSongsOrDefault(songErr ? null : songs, !!search),
        playlists: getPlaylistsOrDefault(playlistErr ? null : playlists),
        search,
        error: songErr ? 'Error loading songs, showing sample music instead.' : null
      });
    });
  });
});

app.get('/playlists', (req, res) => {
  if (!req.session.userId) {
    return res.redirect('/login');
  }

  db.query('SELECT p.id, p.name, COUNT(ps.song_id) AS song_count FROM playlists p LEFT JOIN playlist_songs ps ON p.id = ps.playlist_id GROUP BY p.id', (err, playlists) => {
    if (err) {
      console.error('Playlists query error:', err.message);
      return res.render('playlists', {
        username: req.session.username,
        playlists: getPlaylistsOrDefault(null),
        error: 'Error loading playlists.'
      });
    }

    res.render('playlists', {
      username: req.session.username,
      playlists: getPlaylistsOrDefault(playlists),
      error: null
    });
  });
});

app.get('/playlists/:id', (req, res) => {
  if (!req.session.userId) {
    return res.redirect('/login');
  }

  const playlistId = parseInt(req.params.id, 10);
  if (Number.isNaN(playlistId)) {
    return res.redirect('/playlists');
  }

  db.query('SELECT * FROM playlists WHERE id = ?', [playlistId], (playlistErr, playlistRows) => {
    if (playlistErr || playlistRows.length === 0) {
      console.error('Playlist detail query error:', playlistErr ? playlistErr.message : 'Playlist not found');
      return res.redirect('/playlists');
    }

    const playlist = playlistRows[0];
    db.query(
      'SELECT s.* FROM songs s JOIN playlist_songs ps ON s.id = ps.song_id WHERE ps.playlist_id = ?',
      [playlistId],
      (songErr, songs) => {
        if (songErr) {
          console.error('Playlist songs query error:', songErr.message);
        }

        res.render('playlist-details', {
          username: req.session.username,
          playlist: {
            id: playlist.id,
            name: playlist.name,
            song_count: songs ? songs.length : 0
          },
          songs: getSongsOrDefault(songs, true)
        });
      }
    );
  });
});

// LOGOUT
app.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/');
});

// SERVER START
const basePort = process.env.PORT ? parseInt(process.env.PORT, 10) : 3001;
const initialPort = Number.isNaN(basePort) ? 3001 : basePort;
const maxAttempts = 5;

function startServer(listenPort, attemptsLeft) {
  const server = app.listen(listenPort, () => {
    console.log(`Server running at http://localhost:${listenPort}`);
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE' && attemptsLeft > 0) {
      console.warn(`Port ${listenPort} is already in use. Trying port ${listenPort + 1}...`);
      startServer(listenPort + 1, attemptsLeft - 1);
    } else if (err.code === 'EADDRINUSE') {
      console.error(`Port ${listenPort} is already in use and no alternative port was available after ${maxAttempts} attempts.`);
      process.exit(1);
    } else {
      console.error('Server error:', err.message);
      process.exit(1);
    }
  });
}

startServer(initialPort, maxAttempts);