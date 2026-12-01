import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Search, Sparkles, Ticket } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../services/api'; import MovieCard from '../components/MovieCard'; import Loader from '../components/Loader';
const genres=['All','Action','Sci-Fi','Adventure','Comedy','Drama'];
export default function Home(){
 const [movies,setMovies]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState(''),[genre,setGenre]=useState('All'),[query,setQuery]=useState('');
 useEffect(()=>{api.get('/movies').then(r=>setMovies(r.data)).catch(e=>setError(e.message)).finally(()=>setLoading(false));},[]);
 const filtered=useMemo(()=>movies.filter(m=>(genre==='All'||m.genre===genre)&&(`${m.title} ${m.genre} ${m.language}`).toLowerCase().includes(query.toLowerCase())),[movies,genre,query]);
 const featured=movies.find(m=>m.featured)||movies[0];
 return <><section className="hero"><div className="hero-backdrop" style={featured?{backgroundImage:`linear-gradient(90deg,rgba(8,10,17,.98) 0%,rgba(8,10,17,.86) 47%,rgba(8,10,17,.3) 100%),url(${featured.backdropUrl || featured.posterUrl})`}:{}}/><div className="container hero-content"><div className="eyebrow"><Sparkles size={14}/> THE BIG SCREEN IS CALLING</div><h1>Every great story<br/>starts with a <span>ticket.</span></h1><p>Discover the latest movies, choose your favourite seats and make tonight a movie night.</p><div className="hero-actions"><a href="#now-showing" className="button"><Ticket size={17}/> Explore movies <ArrowRight size={16}/></a><span className="hero-note">Simple booking · Instant confirmation</span></div></div><div className="hero-side-label">YOUR CINEMA, YOUR WAY</div></section>
 <section className="section container" id="now-showing"><div className="section-heading"><div><div className="eyebrow">NOW SHOWING</div><h2>Find your next <span className="text-accent">favourite</span></h2><p>Handpicked stories worth watching on the big screen.</p></div><div className="movie-count">{movies.length} movies listed</div></div>
 <div className="catalog-tools"><div className="genre-pills">{genres.map(g=><button key={g} className={genre===g?'genre-pill active':'genre-pill'} onClick={()=>setGenre(g)}>{g}</button>)}</div><label className="search-box"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search movies..."/></label></div>
 {loading?<Loader label="Loading movies..."/>:error?<div className="notice error-notice">{error}</div>:filtered.length===0?<div className="empty-state"><FilmIcon/><h3>No movies found</h3><p>Try a different search or genre.</p></div>:<div className="movie-grid">{filtered.map(movie=><MovieCard key={movie._id} movie={movie}/>)}</div>}</section>
 <section className="cinema-banner container"><div><div className="eyebrow">THE CINEBOOK EXPERIENCE</div><h2>Great movies. <span>Better memories.</span></h2><p>Pick your seats before someone else does. Your next night out is just a few clicks away.</p></div><Link to="/register" className="button button-light">Get started <ArrowRight size={16}/></Link></section></>;
}
function FilmIcon(){return <Ticket size={32}/>}
