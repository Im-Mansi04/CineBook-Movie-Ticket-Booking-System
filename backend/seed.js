require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');
const User = require('./models/User');
const Movie = require('./models/Movie');
const Show = require('./models/Show');

const poster = path => `https://image.tmdb.org/t/p/w500${path}`;
const backdrop = path => `https://image.tmdb.org/t/p/w1280${path}`;
const movies = [
 { title:'Interstellar', genre:'Sci-Fi', language:'English', durationMins:169, certification:'UA 13+', rating:8.7, posterUrl:poster('/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg'), backdropUrl:backdrop('/xJHokMbljvjADYdit5fK5VHsXyE.jpg'), director:'Christopher Nolan', cast:['Matthew McConaughey','Anne Hathaway','Jessica Chastain'], synopsis:'A team of explorers travels beyond this galaxy to discover whether mankind has a future among the stars.', featured:true },
 { title:'Inception', genre:'Sci-Fi', language:'English', durationMins:148, certification:'UA 13+', rating:8.8, posterUrl:poster('/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg'), backdropUrl:backdrop('/s3TBrRGB1jav7oz3LMsHE3xE2sA.jpg'), director:'Christopher Nolan', cast:['Leonardo DiCaprio','Joseph Gordon-Levitt','Elliot Page'], synopsis:'A skilled thief who steals secrets through dream-sharing is offered a chance to erase his past.', featured:true },
 { title:'Dune: Part Two', genre:'Sci-Fi', language:'English', durationMins:166, certification:'UA 13+', rating:8.5, posterUrl:poster('/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg'), backdropUrl:backdrop('/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg'), director:'Denis Villeneuve', cast:['Timothée Chalamet','Zendaya','Rebecca Ferguson'], synopsis:'Paul Atreides unites with Chani and the Fremen while seeking revenge against those who destroyed his family.', featured:true },
 { title:'The Matrix', genre:'Sci-Fi', language:'English', durationMins:136, certification:'A', rating:8.2, posterUrl:poster('/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg'), backdropUrl:backdrop('/icmmSD4vTTDKOq2vvdulafOGw93.jpg'), director:'Lana Wachowski, Lilly Wachowski', cast:['Keanu Reeves','Laurence Fishburne','Carrie-Anne Moss'], synopsis:'A computer hacker discovers the shocking truth about the world he lives in.', featured:false },
 { title:'The Dark Knight', genre:'Action', language:'English', durationMins:152, certification:'UA 13+', rating:9.0, posterUrl:poster('/qJ2tW6WMUDux911r6m7haRef0WH.jpg'), backdropUrl:backdrop('/hkBaDkMWbLaf8B1lsWsKX7Ew3Xq.jpg'), director:'Christopher Nolan', cast:['Christian Bale','Heath Ledger','Aaron Eckhart'], synopsis:'Batman faces the Joker, a criminal mastermind who pushes Gotham into chaos.', featured:true },
 { title:'John Wick: Chapter 4', genre:'Action', language:'English', durationMins:169, certification:'A', rating:7.7, posterUrl:poster('/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg'), backdropUrl:backdrop('/7I6VUdPj6tQECNHdviJkUHD2u89.jpg'), director:'Chad Stahelski', cast:['Keanu Reeves','Donnie Yen','Bill Skarsgård'], synopsis:'John Wick uncovers a path to defeating the High Table, but powerful enemies stand in his way.', featured:false },
 { title:'Top Gun: Maverick', genre:'Action', language:'English', durationMins:130, certification:'UA 13+', rating:8.3, posterUrl:poster('/62HCnUTziyWcpDaBO2i1DX17ljH.jpg'), backdropUrl:backdrop('/odJ4hx6g6vBt4lBWqJf1Z0D1Njh.jpg'), director:'Joseph Kosinski', cast:['Tom Cruise','Miles Teller','Jennifer Connelly'], synopsis:'After more than thirty years of service, Maverick trains a new generation of pilots for a difficult mission.', featured:false },
 { title:'Spider-Man: Across the Spider-Verse', genre:'Adventure', language:'English', durationMins:140, certification:'U/A 7+', rating:8.6, posterUrl:poster('/8Vt6mWEReuy4Of61Lnj5Xj8393L.jpg'), backdropUrl:backdrop('/4HodYYKEIsGOdinkGi2Ucz6X9i0.jpg'), director:'Joaquim Dos Santos', cast:['Shameik Moore','Hailee Steinfeld','Brian Tyree Henry'], synopsis:'Miles Morales swings across the multiverse and meets a team of Spider-People protecting its existence.', featured:true },
 { title:'Avatar: The Way of Water', genre:'Adventure', language:'English', durationMins:192, certification:'UA 13+', rating:7.6, posterUrl:poster('/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg'), backdropUrl:backdrop('/s16H6tpK2utvwDtzZ8Qy4qm5Emw.jpg'), director:'James Cameron', cast:['Sam Worthington','Zoe Saldaña','Sigourney Weaver'], synopsis:'Jake Sully and Neytiri build a life with their family while protecting the world of Pandora.', featured:false },
 { title:'Barbie', genre:'Comedy', language:'English', durationMins:114, certification:'UA 13+', rating:7.0, posterUrl:poster('/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg'), backdropUrl:backdrop('/ctMserH8g2SeOAnCw5gFjdQF8mo.jpg'), director:'Greta Gerwig', cast:['Margot Robbie','Ryan Gosling','America Ferrera'], synopsis:'Barbie leaves her perfect world and discovers what it means to live in the real world.', featured:false },
 { title:'The Super Mario Bros. Movie', genre:'Comedy', language:'English', durationMins:92, certification:'U', rating:7.0, posterUrl:poster('/qNBAXBIQlnOThrVvA6mA2B5ggV6.jpg'), backdropUrl:backdrop('/2klQ1z1fcHGgQPevbEQdkCn9p9M.jpg'), director:'Aaron Horvath, Michael Jelenic', cast:['Chris Pratt','Anya Taylor-Joy','Charlie Day'], synopsis:'Mario and Luigi are transported to a magical world and set out on an unforgettable adventure.', featured:false },
 { title:'Oppenheimer', genre:'Drama', language:'English', durationMins:180, certification:'A', rating:8.3, posterUrl:poster('/ptpr0kGAckfQkJeJIt8st5dglvd.jpg'), backdropUrl:backdrop('/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg'), director:'Christopher Nolan', cast:['Cillian Murphy','Emily Blunt','Robert Downey Jr.'], synopsis:'The story of J. Robert Oppenheimer and the creation of the atomic bomb.', featured:true },
 { title:'The Shawshank Redemption', genre:'Drama', language:'English', durationMins:142, certification:'A', rating:9.3, posterUrl:poster('/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg'), backdropUrl:backdrop('/kXfqcdQKsToO0OUXHcrrNCHDBzO.jpg'), director:'Frank Darabont', cast:['Tim Robbins','Morgan Freeman','Bob Gunton'], synopsis:'Two imprisoned men form a friendship over the years and find hope through unexpected acts.', featured:false }
];

(async () => {
  try {
    await connectDB();
    for (const item of movies) {
      const slug = item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      await Movie.findOneAndUpdate({ slug }, { ...item, slug, isSeeded: true, active: true }, { upsert: true, new: true, setDefaultsOnInsert: true });
    }
    const sampleMovies = await Movie.find({ isSeeded: true });
    await Show.deleteMany({ seedKey: { $exists: true } });
    const now = new Date();
    const times = [11, 14, 18, 21];
    let count = 0;
    for (const movie of sampleMovies) {
      for (let day = 0; day < 7; day++) {
        for (const hour of times) {
          const showTime = new Date(now); showTime.setDate(now.getDate() + day); showTime.setHours(hour, 0, 0, 0);
          if (showTime <= now) continue;
          const seedKey = `${movie._id}-${showTime.toISOString().slice(0, 13)}`;
          await Show.findOneAndUpdate({ seedKey }, { movie: movie._id, cinemaName: 'CineBook Cinemas', city: 'Ludhiana', screen: 'Screen 1', showTime, ticketPrice: hour >= 18 ? 220 : 180, totalSeats: 80, seedKey }, { upsert: true, new: true });
          count++;
        }
      }
    }
    const adminEmail = String(process.env.ADMIN_EMAIL || 'admin@cinebook.com').toLowerCase();
    const adminPassword = process.env.ADMIN_PASSWORD || 'ChangeMe123!';
    const adminName = process.env.ADMIN_NAME || 'CineBook Admin';
    const hashedPassword = await bcrypt.hash(adminPassword, 12);
    await User.findOneAndUpdate({ email: adminEmail }, { name: adminName, email: adminEmail, password: hashedPassword, isAdmin: true }, { upsert: true, new: true });
    console.log(`Seed complete: ${sampleMovies.length} sample movies, ${count} showtimes created/updated.`);
    console.log(`Admin account ready: ${adminEmail}`);
  } catch (error) { console.error('Seed failed:', error.message); process.exitCode = 1; }
  finally { await mongoose.disconnect(); }
})();
