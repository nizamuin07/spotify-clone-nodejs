const dotenv = require('dotenv');
const mysql = require('mysql2');

dotenv.config();

const db = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'spotify_clone'
});

const sampleAudio = [
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3'
];

const sampleCovers = [
  'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1511376777868-611b54f68947?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1502920514313-52581002a659?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&w=400&q=80'
];

const songs = [
  { title: 'Tum Hi Ho', artist: 'Arijit Singh', album: 'Aashiqui 2', genre: 'Bollywood', duration: 254 },
  { title: 'Tujh Mein Rab Dikhta Hai', artist: 'Roop Kumar Rathod', album: 'Rab Ne Bana Di Jodi', genre: 'Bollywood', duration: 225 },
  { title: 'Galliyan', artist: 'Ankit Tiwari', album: 'Ek Villain', genre: 'Bollywood', duration: 195 },
  { title: 'Channa Mereya', artist: 'Arijit Singh', album: 'Ae Dil Hai Mushkil', genre: 'Bollywood', duration: 240 },
  { title: 'Kal Ho Naa Ho', artist: 'Sonu Nigam', album: 'Kal Ho Naa Ho', genre: 'Bollywood', duration: 300 },
  { title: 'Kabira', artist: 'Arijit Singh', album: 'Yeh Jawaani Hai Deewani', genre: 'Bollywood', duration: 220 },
  { title: 'Tere Bina', artist: 'A.R. Rahman', album: 'Guru', genre: 'Bollywood', duration: 282 },
  { title: 'Tum Se Hi', artist: 'Mohit Chauhan', album: 'Jab We Met', genre: 'Bollywood', duration: 250 },
  { title: 'Agar Tum Saath Ho', artist: 'Alka Yagnik', album: 'Tamasha', genre: 'Bollywood', duration: 230 },
  { title: 'Aithey Aa', artist: 'Arijit Singh', album: 'Brahmastra', genre: 'Bollywood', duration: 185 },
  { title: 'Pee Loon', artist: 'Mohit Chauhan', album: 'Once Upon A Time In Mumbaai', genre: 'Bollywood', duration: 215 },
  { title: 'Sun Saathiya', artist: 'Priya Saraiya', album: 'ABCD 2', genre: 'Bollywood', duration: 220 },
  { title: 'Mast Magan', artist: 'Arijit Singh', album: '2 States', genre: 'Bollywood', duration: 240 },
  { title: 'Raabta', artist: 'Arijit Singh', album: 'Agent Vinod', genre: 'Bollywood', duration: 210 },
  { title: 'Dil Diyan Gallan', artist: 'Atif Aslam', album: 'Tiger Zinda Hai', genre: 'Bollywood', duration: 250 },
  { title: 'Jeene Laga Hoon', artist: 'Atif Aslam', album: 'Ramaiya Vastavaiya', genre: 'Bollywood', duration: 200 },
  { title: 'Phir Le Aaya Dil', artist: 'Rekha Bhardwaj', album: 'Barfi!', genre: 'Bollywood', duration: 235 },
  { title: 'Zaalima', artist: 'Arijit Singh', album: 'Raees', genre: 'Bollywood', duration: 215 },
  { title: 'Tum Mile', artist: 'Neeraj Shridhar', album: 'Tum Mile', genre: 'Bollywood', duration: 225 },
  { title: 'Samjhawan', artist: 'Arijit Singh', album: 'Humpty Sharma Ki Dulhania', genre: 'Bollywood', duration: 245 },
  { title: 'Enna Sona', artist: 'Arijit Singh', album: 'OK Jaanu', genre: 'Bollywood', duration: 195 },
  { title: 'Ae Dil Hai Mushkil', artist: 'Arijit Singh', album: 'Ae Dil Hai Mushkil', genre: 'Bollywood', duration: 285 },
  { title: 'Humko Humise Chura Lo', artist: 'Lata Mangeshkar', album: 'Mohabbatein', genre: 'Bollywood', duration: 280 },
  { title: 'Tum Jo Aaye', artist: 'Rahat Fateh Ali Khan', album: 'Once Upon a Time in Mumbaai', genre: 'Bollywood', duration: 230 },
  { title: 'Tera Ban Jaunga', artist: 'Tulsi Kumar', album: 'Kabir Singh', genre: 'Bollywood', duration: 232 },
  { title: 'Dilbar', artist: 'Neha Kakkar', album: 'Satyameva Jayate', genre: 'Bollywood', duration: 225 },
  { title: 'Kaun Tujhe', artist: 'Palak Muchhal', album: 'M.S. Dhoni: The Untold Story', genre: 'Bollywood', duration: 195 },
  { title: 'Subhanallah', artist: 'Shaan', album: 'Yeh Jawaani Hai Deewani', genre: 'Bollywood', duration: 225 },
  { title: 'Soch Na Sake', artist: 'Arijit Singh', album: 'Airlift', genre: 'Bollywood', duration: 235 },
  { title: 'Tu Chale', artist: 'Armaan Malik', album: 'I', genre: 'Bollywood', duration: 215 },
  { title: 'Janam Janam', artist: 'Arijit Singh', album: 'Dilwale', genre: 'Bollywood', duration: 320 },
  { title: 'Dil Dhadakne Do', artist: 'Priyanka Chopra', album: 'Zindagi Na Milegi Dobara', genre: 'Bollywood', duration: 210 },
  { title: 'Tujhko Jo Paaya', artist: 'Mohit Chauhan', album: 'Crook', genre: 'Bollywood', duration: 225 },
  { title: 'Bol Do Na Zara', artist: 'Armaan Malik', album: 'Jannat 2', genre: 'Bollywood', duration: 240 },
  { title: 'Barso Re', artist: 'Shreya Ghoshal', album: 'Guru', genre: 'Bollywood', duration: 260 },
  { title: 'Mere Haath Mein', artist: 'Sonu Nigam', album: 'Fanaa', genre: 'Bollywood', duration: 235 },
  { title: 'Tere Liye', artist: 'Lata Mangeshkar', album: 'Veer-Zaara', genre: 'Bollywood', duration: 280 },
  { title: 'Jab Tak', artist: 'Armaan Malik', album: 'M.S. Dhoni: The Untold Story', genre: 'Bollywood', duration: 245 },
  { title: 'Kabhi Kabhi Aditi', artist: 'Rashid Ali', album: 'Jaane Tu... Ya Jaane Na', genre: 'Bollywood', duration: 210 },
  { title: 'Aashiyan', artist: 'Amitabh Bhattacharya', album: 'Barfi!', genre: 'Bollywood', duration: 215 },
  { title: 'Aankh Marey', artist: 'Neha Kakkar', album: 'Simmba', genre: 'Bollywood', duration: 165 },
  { title: 'Dil Chori', artist: 'Yo Yo Honey Singh', album: 'Sonu Ke Titu Ki Sweety', genre: 'Bollywood', duration: 200 },
  { title: 'Bom Diggy Diggy', artist: 'Zack Knight', album: 'Sonu Ke Titu Ki Sweety', genre: 'Bollywood', duration: 180 },
  { title: 'Nashe Si Chadh Gayi', artist: 'Arijit Singh', album: 'Befikre', genre: 'Bollywood', duration: 205 },
  { title: 'Kar Gayi Chull', artist: 'Badshah', album: 'Kapoor & Sons', genre: 'Bollywood', duration: 190 },
  { title: 'Apna Time Aayega', artist: 'Ranveer Singh', album: 'Gully Boy', genre: 'Bollywood', duration: 170 },
  { title: 'Tareefan', artist: 'Kavita Seth', album: 'Veere Di Wedding', genre: 'Bollywood', duration: 160 },
  { title: 'London Thumakda', artist: 'Benny Dayal', album: 'Queen', genre: 'Bollywood', duration: 180 },
  { title: 'Tamma Tamma Again', artist: 'Badshah', album: 'Badrinath Ki Dulhania', genre: 'Bollywood', duration: 195 },
  { title: 'High Heels Te Nachche', artist: 'Honey Singh', album: 'Ki & Ka', genre: 'Bollywood', duration: 210 },
  { title: 'Makhna', artist: 'Tanishk Bagchi', album: 'Drive', genre: 'Bollywood', duration: 205 },
  { title: 'Bekhayali', artist: 'Sachet Tandon', album: 'Kabir Singh', genre: 'Bollywood', duration: 240 },
  { title: 'Dilbaro', artist: 'Harshdeep Kaur', album: 'Raazi', genre: 'Bollywood', duration: 225 },
  { title: 'Tujhe Kitna Chahne Lage', artist: 'Arijit Singh', album: 'Kabir Singh', genre: 'Bollywood', duration: 255 },
  { title: 'Humma Humma', artist: 'Badshah', album: 'Ok Jaanu', genre: 'Bollywood', duration: 215 },
  { title: 'Chogada', artist: 'Asees Kaur', album: 'Loveyatri', genre: 'Bollywood', duration: 185 },
  { title: 'Gallan Goodiyaan', artist: 'Yashita Sharma', album: 'Dil Dhadakne Do', genre: 'Bollywood', duration: 235 },
  { title: 'Jag Ghoomeya', artist: 'Rahat Fateh Ali Khan', album: 'Sultan', genre: 'Bollywood', duration: 240 },
  { title: 'Balam Pichkari', artist: 'Vishal Dadlani', album: 'Yeh Jawaani Hai Deewani', genre: 'Bollywood', duration: 190 },
  { title: 'Sooraj Dooba Hain', artist: 'Arijit Singh', album: 'Roy', genre: 'Bollywood', duration: 215 },
  { title: 'Subah Hone Na De', artist: 'Arijit Singh', album: 'Desi Boyz', genre: 'Bollywood', duration: 198 },
  { title: 'Kaho Naa Pyaar Hai', artist: 'A.R. Rahman', album: 'Kaho Naa... Pyaar Hai', genre: 'Bollywood', duration: 220 },
  { title: 'Kuch Kuch Hota Hai', artist: 'Udit Narayan', album: 'Kuch Kuch Hota Hai', genre: 'Bollywood', duration: 250 },
  { title: 'Tujhe Dekha To', artist: 'Kumar Sanu', album: 'Dilwale Dulhania Le Jayenge', genre: 'Bollywood', duration: 245 },
  { title: 'Pehla Nasha', artist: 'Udit Narayan', album: 'Jo Jeeta Wohi Sikandar', genre: 'Bollywood', duration: 300 },
  { title: 'Chaiyya Chaiyya', artist: 'Sukhwinder Singh', album: 'Dil Se', genre: 'Bollywood', duration: 297 },
  { title: 'Keh Do Ke Tum', artist: 'Kumar Sanu', album: 'Tezaab', genre: 'Bollywood', duration: 260 },
  { title: 'Yeh Dil Deewana', artist: 'Kumar Sanu', album: 'Pardes', genre: 'Bollywood', duration: 250 },
  { title: 'Mere Sapno Ki Rani', artist: 'Kishore Kumar', album: 'Aradhana', genre: 'Bollywood', duration: 220 },
  { title: 'Aye Mere Humsafar', artist: 'Udit Narayan', album: 'Qayamat Se Qayamat Tak', genre: 'Bollywood', duration: 260 },
  { title: 'Ho Gaya Hai Tujhko Toh Pyaar', artist: 'Udit Narayan', album: 'Dilwale Dulhania Le Jayenge', genre: 'Bollywood', duration: 240 },
  { title: 'Mere Mehboob Qayamat Hogi', artist: 'Kishore Kumar', album: 'Mr. X in Bombay', genre: 'Bollywood', duration: 230 },
  { title: 'Rafta Rafta', artist: 'Kishore Kumar', album: 'Andaaz', genre: 'Bollywood', duration: 245 },
  { title: 'Bahon Ke Darmiyan', artist: 'Kumar Sanu', album: 'Khamoshi', genre: 'Bollywood', duration: 225 },
  { title: 'Dil To Pagal Hai', artist: 'Lata Mangeshkar', album: 'Dil To Pagal Hai', genre: 'Bollywood', duration: 285 },
  { title: 'Kuch Kuch Hota Hai', artist: 'Alka Yagnik', album: 'Kuch Kuch Hota Hai', genre: 'Bollywood', duration: 250 },
  { title: 'Tum Mile Dil Khile', artist: 'Kumar Sanu', album: 'Criminal', genre: 'Bollywood', duration: 230 },
  { title: 'O Re Piya', artist: 'Rahul Ram', album: 'Aaja Nachle', genre: 'Bollywood', duration: 220 },
  { title: 'Kaho Naa Kaho', artist: 'Mika Singh', album: 'Murder', genre: 'Bollywood', duration: 215 },
  { title: 'Ek Ladki Ko Dekha', artist: 'Kumar Sanu', album: '1942: A Love Story', genre: 'Bollywood', duration: 245 },
  { title: 'Pardesi Pardesi', artist: 'Udit Narayan', album: 'Raja Hindustani', genre: 'Bollywood', duration: 280 },
  { title: 'Meri Mehbooba', artist: 'Mohammed Rafi', album: 'Pardesi', genre: 'Bollywood', duration: 210 },
  { title: 'Yeh Jo Mohabbat Hai', artist: 'Kumar Sanu', album: 'Kareeb', genre: 'Bollywood', duration: 240 },
  { title: 'Haule Haule', artist: 'Vishal Dadlani', album: 'Rab Ne Bana Di Jodi', genre: 'Bollywood', duration: 225 },
  { title: 'Tera Hone Laga Hoon', artist: 'Atif Aslam', album: 'Ajab Prem Ki Ghazab Kahani', genre: 'Bollywood', duration: 250 },
  { title: 'Mile Ho Tum', artist: 'Neha Kakkar', album: 'Fever', genre: 'Bollywood', duration: 245 },
  { title: 'Aashiqui Aa Gayi', artist: 'Arijit Singh', album: 'Radhe Shyam', genre: 'Bollywood', duration: 210 },
  { title: 'Mast Kalandar', artist: 'Shankar Mahadevan', album: 'Heyy Babyy', genre: 'Bollywood', duration: 200 },
  { title: 'Tu Hi Hai', artist: 'Arijit Singh', album: 'Dear Zindagi', genre: 'Bollywood', duration: 230 },
  { title: 'Phir Bhi Tumko Chaahunga', artist: 'Arijit Singh', album: 'Half Girlfriend', genre: 'Bollywood', duration: 245 },
  { title: 'Tere Sang Yaara', artist: 'Atif Aslam', album: 'Rustom', genre: 'Bollywood', duration: 240 },
  { title: 'Humsafar', artist: 'Akshay Kumar', album: 'Badrinath Ki Dulhania', genre: 'Bollywood', duration: 210 },
  { title: 'Iktara', artist: 'Amitabh Bhattacharya', album: 'Wake Up Sid', genre: 'Bollywood', duration: 250 },
  { title: 'Zinda', artist: 'Siddharth Mahadevan', album: 'Bhaag Milkha Bhaag', genre: 'Bollywood', duration: 245 },
  { title: 'Saibo', artist: 'Shreya Ghoshal', album: 'Shor in the City', genre: 'Bollywood', duration: 235 },
  { title: 'Sunn Raha Hai', artist: 'Ankit Tiwari', album: 'Aashiqui 2', genre: 'Bollywood', duration: 225 },
  { title: 'Humko Tumse Pyaar Hai', artist: 'Arijit Singh', album: 'Kahaani 2', genre: 'Bollywood', duration: 220 },
  { title: 'Tere Naal', artist: 'Nikhil D’Souza', album: 'Crooked', genre: 'Bollywood', duration: 215 },
  { title: 'Jeena Jeena', artist: 'Atif Aslam', album: 'Badlapur', genre: 'Bollywood', duration: 230 },
  { title: 'Sau Aankhiyon Wale', artist: 'Arijit Singh', album: 'Tere Bin Laden', genre: 'Bollywood', duration: 245 },
  { title: 'Raanjhanaa', artist: 'Sonu Nigam', album: 'Raanjhanaa', genre: 'Bollywood', duration: 260 }
];

const sql = 'INSERT INTO songs (title, artist, file_path) VALUES (?, ?, ?)';

function seedSongs() {
  let inserted = 0;

  db.connect((err) => {
    if (err) {
      console.error('MySQL connection error:', err.message);
      process.exit(1);
    }

    console.log('Connected to MySQL database. Seeding Bollywood songs...');

    songs.forEach((song, index) => {
      const filePath = sampleAudio[index % sampleAudio.length];
      const coverArt = sampleCovers[index % sampleCovers.length];
      const params = [song.title, song.artist, filePath];

      db.query(sql, params, (err) => {
        if (err) {
          console.error(`Failed to insert ${song.title}:`, err.message);
        } else {
          inserted += 1;
        }

        if (index === songs.length - 1) {
          console.log(`${inserted} Bollywood songs added to the database.`);
          db.end();
        }
      });
    });
  });
}

seedSongs();
