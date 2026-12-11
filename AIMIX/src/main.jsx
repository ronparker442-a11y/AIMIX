import React, { useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Search, Home, Compass, Radio, Library, ChartNoAxesColumnIncreasing,
  PlusCircle, Play, Pause, SkipBack, SkipForward, Heart, Volume2,
  Shuffle, Repeat, ListMusic, Upload, Music2, Sparkles, Menu, X,
  ChevronRight, MoreHorizontal, Headphones, Crown, Disc3, UserRound,
  Settings, Check, ExternalLink, Clock3, AudioLines, Mic2, ShieldCheck
} from "lucide-react";
import "./styles.css";

const tracks = [
  { id: 1, title: "Neon Afterglow", artist: "Nova Saint", genre: "Electronic", album: "After Hours in Orbit", duration: "3:24", colors: "cover-purple", plays: "18.2K", tool: "Suno AI", style: "Synth-pop / Dance", note: "AI-assisted production; creator-written concept and edits." },
  { id: 2, title: "Velvet Skies", artist: "Juno Vale", genre: "R&B", album: "Velvet Skies", duration: "3:51", colors: "cover-pink", plays: "12.8K", tool: "Udio", style: "Alternative R&B", note: "AI-generated arrangement with creator-directed lyrics." },
  { id: 3, title: "Midnight Run", artist: "P4rk3rbeat", genre: "Hip-Hop", album: "City Lights", duration: "2:58", colors: "cover-blue", plays: "9.4K", tool: "Suno AI", style: "Melodic Hip-Hop", note: "AI-assisted music production; creator-curated final version." },
  { id: 4, title: "Dust & Diamonds", artist: "Weston Kade", genre: "Country", album: "Open Roads", duration: "3:36", colors: "cover-gold", plays: "8.1K", tool: "Suno AI", style: "Modern Country", note: "Creator-directed country production." },
  { id: 5, title: "Gravity Hearts", artist: "Echo Bloom", genre: "Pop", album: "Gravity Hearts", duration: "3:12", colors: "cover-cyan", plays: "7.7K", tool: "Stable Audio", style: "Dream Pop", note: "AI-assisted composition and creator edits." },
  { id: 6, title: "Blue Hour", artist: "Milo North", genre: "Ambient", album: "Quiet Signals", duration: "4:08", colors: "cover-teal", plays: "6.3K", tool: "Riffusion", style: "Ambient / Chill", note: "AI-generated instrumental, selected and arranged by creator." },
  { id: 7, title: "Electric Fever", artist: "Kira Lux", genre: "Electronic", album: "Electric Fever", duration: "3:44", colors: "cover-orange", plays: "5.9K", tool: "Udio", style: "House / Dance", note: "Creator-directed AI-assisted production." },
  { id: 8, title: "Sunday Morning", artist: "The Augusts", genre: "Soul", album: "Sunday Morning", duration: "3:29", colors: "cover-green", plays: "5.1K", tool: "Suno AI", style: "Soul / R&B", note: "AI-assisted demo release; rights must be confirmed by uploader." }
];

const creators = [
  { name: "Nova Saint", tag: "Electronic · Synth-pop", initials: "NS", color: "avatar-violet", followers: "4.8K" },
  { name: "P4rk3rbeat", tag: "Hip-Hop · R&B", initials: "P4", color: "avatar-blue", followers: "3.2K" },
  { name: "Juno Vale", tag: "Alternative R&B", initials: "JV", color: "avatar-rose", followers: "2.9K" },
  { name: "Weston Kade", tag: "Modern Country", initials: "WK", color: "avatar-gold", followers: "1.7K" }
];

const genres = ["Hip-Hop", "R&B", "Pop", "Electronic", "Country", "Rock", "Jazz", "Ambient", "Soul", "Latin", "Gospel", "Classical"];

function Cover({ track, large = false }) {
  return <div className={`cover ${track.colors} ${large ? "cover-large" : ""}`} aria-label={`${track.album} artwork`}>
    <div className="cover-glow" />
    <span className="cover-kicker">AIMIX SOUND</span>
    <span className="cover-title">{track.album}</span>
    <span className="cover-artist">{track.artist}</span>
    <AudioLines className="cover-wave" size={large ? 58 : 34} strokeWidth={1.4} />
  </div>;
}

function SectionHeading({ title, subtitle, action, onAction }) {
  return <div className="section-heading">
    <div><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div>
    {action && <button className="text-button" onClick={onAction}>{action}<ChevronRight size={16}/></button>}
  </div>;
}

function App() {
  const [page, setPage] = useState("Discover");
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("All");
  const [current, setCurrent] = useState(tracks[0]);
  const [playing, setPlaying] = useState(false);
  const [liked, setLiked] = useState([3]);
  const [saved, setSaved] = useState([]);
  const [volume, setVolume] = useState(72);
  const [progress, setProgress] = useState(28);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [showCredits, setShowCredits] = useState(false);
  const [toast, setToast] = useState("");
  const [artistName, setArtistName] = useState("Your Artist Name");
  const [bio, setBio] = useState("Independent creator making music with imagination and AI-assisted tools.");
  const [uploadTitle, setUploadTitle] = useState("");
  const [uploadTool, setUploadTool] = useState("Suno AI");
  const [rights, setRights] = useState(false);
  const [drafts, setDrafts] = useState([]);
  const fileRef = useRef(null);

  const filtered = useMemo(() => tracks.filter(t => {
    const matchesQuery = `${t.title} ${t.artist} ${t.genre} ${t.album}`.toLowerCase().includes(query.toLowerCase());
    const matchesGenre = genre === "All" || t.genre.toLowerCase() === genre.toLowerCase();
    return matchesQuery && matchesGenre;
  }), [query, genre]);

  function notify(message) {
    setToast(message);
    window.clearTimeout(notify.timer);
    notify.timer = window.setTimeout(() => setToast(""), 2300);
  }

  function playTrack(track) {
    setCurrent(track);
    setPlaying(true);
    setProgress(0);
  }

  function toggleLike(id) {
    setLiked(old => old.includes(id) ? old.filter(x => x !== id) : [...old, id]);
  }

  function navTo(next) {
    setPage(next);
    setMobileNav(false);
    setQuery("");
    setGenre("All");
  }

  function nextTrack(direction = 1) {
    const index = tracks.findIndex(t => t.id === current.id);
    const next = tracks[(index + direction + tracks.length) % tracks.length];
    playTrack(next);
  }

  function submitRelease(e) {
    e.preventDefault();
    if (!uploadTitle.trim() || !rights) {
      notify("Add a track title and confirm you have the required rights.");
      return;
    }
    setDrafts(old => [{ title: uploadTitle, tool: uploadTool, status: "Draft — not published" }, ...old]);
    setUploadTitle("");
    setRights(false);
    if (fileRef.current) fileRef.current.value = "";
    notify("Release saved as a private demo draft.");
  }

  const navItems = [
    { label: "Discover", icon: Home },
    { label: "Browse", icon: Compass },
    { label: "AIMIX Radio", icon: Radio },
    { label: "My Music", icon: Library },
    { label: "Charts", icon: ChartNoAxesColumnIncreasing }
  ];

  return <div className="app-shell">
    <aside className={`sidebar ${mobileNav ? "sidebar-open" : ""}`}>
      <div className="brand" onClick={() => navTo("Discover")} role="button" tabIndex="0">
        <div className="brand-mark"><AudioLines size={23}/></div>
        <div><strong>AIMIX</strong><small>AI MUSIC NETWORK</small></div>
        <button className="mobile-close icon-button" onClick={() => setMobileNav(false)}><X/></button>
      </div>
      <button className="primary-button sidebar-upload" onClick={() => navTo("Creator Studio")}><PlusCircle size={17}/> Creator Studio</button>
      <div className="nav-label">MENU</div>
      <nav className="main-nav">
        {navItems.map(({label, icon: Icon}) => <button key={label} className={page === label ? "active" : ""} onClick={() => navTo(label)}><Icon size={18}/><span>{label}</span>{label === "My Music" && <span className="nav-count">{liked.length}</span>}</button>)}
      </nav>
      <div className="nav-label nav-label-spaced">YOUR SPACE</div>
      <nav className="main-nav">
        <button className={page === "Creator Studio" ? "active" : ""} onClick={() => navTo("Creator Studio")}><Upload size={18}/><span>Upload music</span></button>
        <button onClick={() => notify("Playlist tools are available in this demo.")}><ListMusic size={18}/><span>Playlists</span></button>
        <button onClick={() => notify("Account settings will be connected in a future release.")}><Settings size={18}/><span>Settings</span></button>
      </nav>
      <div className="sidebar-bottom">
        <div className="creator-promo">
          <div className="promo-icon"><Sparkles size={17}/></div>
          <strong>Made something amazing?</strong>
          <p>Put your sound in the spotlight.</p>
          <button onClick={() => navTo("Creator Studio")}>Start creating <ChevronRight size={14}/></button>
        </div>
        <div className="sidebar-footer"><span className="status-dot"/> Demo experience <span>v0.1</span></div>
      </div>
    </aside>

    <main className="main-area">
      <header className="topbar">
        <button className="mobile-menu icon-button" onClick={() => setMobileNav(true)}><Menu/></button>
        <div className="breadcrumbs"><span>AIMIX</span><ChevronRight size={14}/><strong>{page}</strong></div>
        <div className="top-actions">
          <label className="search-box"><Search size={17}/><input value={query} onChange={e => {setQuery(e.target.value); if(page !== "Browse") setPage("Browse");}} placeholder="Search tracks, artists..." /><kbd>⌘ K</kbd></label>
          <button className="avatar avatar-small avatar-violet" onClick={() => navTo("Creator Studio")}>U</button>
        </div>
      </header>

      <div className="page-content">
        {page === "Discover" && <DiscoverPage {...{tracks, creators, liked, playTrack, toggleLike, navTo, setGenre, notify}}/>}
        {page === "Browse" && <BrowsePage {...{filtered, genre, setGenre, liked, playTrack, toggleLike, query}}/>}
        {page === "AIMIX Radio" && <RadioPage {...{playTrack, notify}}/>}
        {page === "My Music" && <MyMusicPage {...{tracks, liked, saved, playTrack, toggleLike, notify}}/>}
        {page === "Charts" && <ChartsPage {...{tracks, playTrack}}/>}
        {page === "Creator Studio" && <CreatorPage {...{artistName,setArtistName,bio,setBio,uploadTitle,setUploadTitle,uploadTool,setUploadTool,rights,setRights,submitRelease,drafts,fileRef,notify}}/>}
      </div>
      <footer className="site-footer"><span>© 2025–2026 AIMIX</span><span>Where AI Music Comes Alive.</span><span><a href="#guidelines" onClick={e => {e.preventDefault(); notify("Community guidelines page is a planned integration.");}}>Community Guidelines</a> · <a href="#copyright" onClick={e => {e.preventDefault(); notify("Copyright policy page is a planned integration.");}}>Copyright</a></span></footer>
    </main>

    <div className="player-bar">
      <div className="now-playing">
        <Cover track={current}/>
        <div className="now-meta"><strong>{current.title}</strong><span>{current.artist}</span></div>
        <button className={`icon-button like-button ${liked.includes(current.id) ? "liked" : ""}`} onClick={() => toggleLike(current.id)} aria-label="Like track"><Heart size={17} fill={liked.includes(current.id) ? "currentColor" : "none"}/></button>
      </div>
      <div className="player-center">
        <div className="player-controls">
          <button className={`icon-button subtle ${shuffle ? "control-on" : ""}`} onClick={() => setShuffle(!shuffle)} aria-label="Shuffle"><Shuffle size={16}/></button>
          <button className="icon-button" onClick={() => nextTrack(-1)} aria-label="Previous"><SkipBack size={19} fill="currentColor"/></button>
          <button className="play-button" onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause" : "Play"}>{playing ? <Pause size={18} fill="currentColor"/> : <Play size={18} fill="currentColor"/>}</button>
          <button className="icon-button" onClick={() => nextTrack(1)} aria-label="Next"><SkipForward size={19} fill="currentColor"/></button>
          <button className={`icon-button subtle ${repeat ? "control-on" : ""}`} onClick={() => setRepeat(!repeat)} aria-label="Repeat"><Repeat size={16}/></button>
        </div>
        <div className="progress-row"><span>{progress === 0 ? "0:00" : "1:02"}</span><input aria-label="Track progress" type="range" min="0" max="100" value={progress} onChange={e => setProgress(Number(e.target.value))}/><span>{current.duration}</span></div>
      </div>
      <div className="player-extra">
        <button className="icon-button subtle" onClick={() => setShowCredits(!showCredits)} title="AI creation credits"><Sparkles size={17}/></button>
        <button className="icon-button subtle" onClick={() => notify("Queue is ready for the next iteration.")} title="Queue"><ListMusic size={17}/></button>
        <Volume2 size={17} className="volume-icon"/>
        <input aria-label="Volume" className="volume-range" type="range" min="0" max="100" value={volume} onChange={e => setVolume(Number(e.target.value))}/>
      </div>
    </div>

    {showCredits && <div className="credits-popover"><button className="popover-close" onClick={() => setShowCredits(false)}><X size={16}/></button><div className="eyebrow"><Sparkles size={14}/> AI CREATION CREDITS</div><h3>{current.title}</h3><p><strong>Artist:</strong> {current.artist}</p><p><strong>Generator:</strong> {current.tool}</p><p><strong>Style:</strong> {current.style}</p><p>{current.note}</p><small>Creator-provided disclosure. AIMIX does not independently verify generator licenses.</small></div>}
    {toast && <div className="toast"><Check size={16}/>{toast}</div>}
  </div>;
}

function DiscoverPage({tracks, creators, liked, playTrack, toggleLike, navTo, setGenre, notify}) {
  return <>
    <section className="hero">
      <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-line"/> THE NEXT SOUND IS HERE</div><h1>Music has a<br/><em>new dimension.</em></h1><p>Discover independent artists shaping the future of sound with AI-assisted creativity.</p><div className="hero-buttons"><button className="primary-button" onClick={() => navTo("Browse")}><Compass size={17}/> Explore music</button><button className="secondary-button" onClick={() => navTo("Creator Studio")}><PlusCircle size={17}/> I'm a creator</button></div><div className="hero-proof"><span><span className="status-dot"/> A global creator community</span><span>·</span><span>Made for the music curious</span></div></div>
      <div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="hero-disc"><div className="disc-center"><AudioLines size={45}/></div></div><div className="floating-card floating-top"><Sparkles size={15}/><span>AI-powered creativity</span></div><div className="floating-card floating-bottom"><div className="mini-bars"><i/><i/><i/><i/><i/><i/></div><span>Find your next favorite</span></div></div>
    </section>
    <section className="stat-strip"><div><strong>Independent voices</strong><span>Discover beyond the mainstream</span></div><div><strong>Many ways to create</strong><span>Multiple AI tools and workflows</span></div><div><strong>One music universe</strong><span>Listeners and creators together</span></div></section>
    <section className="content-section"><SectionHeading title="Made for your next obsession" subtitle="Fresh sounds from the AIMIX community." action="Explore all" onAction={() => navTo("Browse")}/><div className="track-grid">{tracks.slice(0,4).map(t => <TrackCard key={t.id} track={t} liked={liked.includes(t.id)} onPlay={() => playTrack(t)} onLike={() => toggleLike(t.id)}/>)}</div></section>
    <section className="content-section"><SectionHeading title="Find your frequency" subtitle="Pick a mood, discover a whole new world."/><div className="genre-grid">{genres.slice(0,8).map((g,i)=><button className={`genre-tile genre-${i}`} key={g} onClick={()=>{setGenre(g);navTo("Browse");}}><span>{g}</span><AudioLines size={24}/></button>)}</div></section>
    <section className="content-section"><SectionHeading title="Creators to know" subtitle="Meet the artists behind the sound." action="Browse creators" onAction={()=>notify("Creator directory is coming soon.")}/><div className="creator-row">{creators.map(c=><div className="creator-card" key={c.name}><div className={`avatar avatar-large ${c.color}`}>{c.initials}</div><div className="creator-info"><strong>{c.name}</strong><span>{c.tag}</span><small>{c.followers} followers · Sample profile</small></div><button className="follow-button" onClick={()=>notify(`Following ${c.name} in this demo.`)}>Follow</button></div>)}</div></section>
    <section className="creator-banner"><div className="banner-icon"><Mic2 size={28}/></div><div><div className="eyebrow">YOUR MUSIC. YOUR MOMENT.</div><h2>Every creator deserves a stage.</h2><p>Build your artist profile and get your sound ready for discovery.</p></div><button className="secondary-button" onClick={()=>navTo("Creator Studio")}>Open Creator Studio <ChevronRight size={16}/></button></section>
  </>;
}

function TrackCard({track, liked, onPlay, onLike}) {
  return <article className="track-card"><div className="track-cover-wrap"><Cover track={track}/><button className="cover-play" onClick={onPlay} aria-label={`Play ${track.title}`}><Play size={19} fill="currentColor"/></button></div><div className="track-card-info"><div className="track-title-line"><strong>{track.title}</strong><button className={`icon-button tiny-like ${liked ? "liked" : ""}`} onClick={onLike}><Heart size={16} fill={liked ? "currentColor" : "none"}/></button></div><span>{track.artist}</span><div className="track-card-foot"><small>{track.genre}</small><small>{track.duration}</small></div></div></article>;
}

function BrowsePage({filtered, genre, setGenre, liked, playTrack, toggleLike, query}) {
  return <><div className="page-intro"><div className="eyebrow">THE AIMIX CATALOG</div><h1>Browse music<span>.</span></h1><p>Explore sounds, styles, and independent creators from across the AI music universe.</p></div><div className="filter-pills"><button className={genre==="All"?"selected":""} onClick={()=>setGenre("All")}>All music</button>{genres.map(g=><button key={g} className={genre===g?"selected":""} onClick={()=>setGenre(g)}>{g}</button>)}</div><SectionHeading title={query ? `Results for “${query}”` : genre==="All"?"All tracks":`${genre} tracks`} subtitle={`${filtered.length} sample releases`}/>{filtered.length ? <div className="track-grid browse-grid">{filtered.map(t=><TrackCard key={t.id} track={t} liked={liked.includes(t.id)} onPlay={()=>playTrack(t)} onLike={()=>toggleLike(t.id)}/>)}</div> : <div className="empty-state"><Search size={30}/><h3>No tracks found</h3><p>Try another search or choose a different genre.</p></div>}</>;
}

function RadioPage({playTrack, notify}) {
  const stations=[["AIMIX Selects","A little bit of everything, picked for discovery.","station-violet"],["After Dark R&B","Smooth vocals, late-night moods, and soulful textures.","station-rose"],["Future Frequency","Electronic, synth-pop, and forward-thinking sounds.","station-blue"],["Country Roads","New-school country and independent storytellers.","station-gold"]];
  return <><div className="page-intro"><div className="eyebrow">TUNE INTO SOMETHING NEW</div><h1>AIMIX Radio<span>.</span></h1><p>Genre-led stations for the moments, moods, and sounds you love.</p></div><div className="station-grid">{stations.map((s,i)=><button className={`station-card ${s[2]}`} key={s[0]} onClick={()=>{playTrack(tracks[i]);notify(`${s[0]} station started in demo mode.`);}}><div className="station-art"><Radio size={42}/><span>AMX / 0{i+1}</span></div><div className="station-copy"><strong>{s[0]}</strong><p>{s[1]}</p><span>PLAY STATION <Play size={13} fill="currentColor"/></span></div></button>)}</div><div className="notice-box"><Radio size={19}/><div><strong>Radio is in demo mode</strong><p>Station playback uses the sample catalog. Continuous personalized radio and licensed streaming delivery are future integrations.</p></div></div></>;
}

function MyMusicPage({tracks, liked, saved, playTrack, toggleLike, notify}) {
  const favorites=tracks.filter(t=>liked.includes(t.id));
  return <><div className="page-intro"><div className="eyebrow">YOUR PERSONAL COLLECTION</div><h1>My music<span>.</span></h1><p>Your saved sounds, favorite tracks, and listening space.</p></div><div className="library-summary"><div><Heart size={20}/><strong>{favorites.length}</strong><span>Liked tracks</span></div><div><ListMusic size={20}/><strong>{saved.length}</strong><span>Saved releases</span></div><div><Headphones size={20}/><strong>Demo</strong><span>Listening history</span></div></div><SectionHeading title="Your liked tracks"/>{favorites.length ? <div className="track-grid">{favorites.map(t=><TrackCard key={t.id} track={t} liked onPlay={()=>playTrack(t)} onLike={()=>toggleLike(t.id)}/>)}</div> : <div className="empty-state"><Heart size={30}/><h3>Your collection starts here</h3><p>Tap the heart on any track to save it to your liked music.</p><button className="primary-button" onClick={()=>notify("Explore the Discover page to find music.")}>Find music</button></div>}</>;
}

function ChartsPage({tracks, playTrack}) {
  return <><div className="page-intro"><div className="eyebrow">WHAT'S MOVING</div><h1>AIMIX charts<span>.</span></h1><p>Explore sample rankings from the demo catalog. Real charts will require verified play data.</p></div><div className="chart-list">{[...tracks].sort((a,b)=>parseFloat(b.plays)-parseFloat(a.plays)).map((t,i)=><div className="chart-row" key={t.id}><span className="chart-rank">{String(i+1).padStart(2,"0")}</span><Cover track={t}/><div className="chart-track"><strong>{t.title}</strong><span>{t.artist} · {t.genre}</span></div><span className="chart-plays">{t.plays} <small>sample plays</small></span><button className="icon-button" onClick={()=>playTrack(t)}><Play size={17}/></button></div>)}</div><div className="notice-box"><ChartNoAxesColumnIncreasing size={19}/><div><strong>Illustrative demo rankings</strong><p>These numbers are fictional placeholders, not real listener analytics or verified stream counts.</p></div></div></>;
}

function CreatorPage({artistName,setArtistName,bio,setBio,uploadTitle,setUploadTitle,uploadTool,setUploadTool,rights,setRights,submitRelease,drafts,fileRef,notify}) {
  return <><div className="page-intro creator-intro"><div><div className="eyebrow">YOUR CREATIVE HQ</div><h1>Creator Studio<span>.</span></h1><p>Manage your artist identity and prepare your next release.</p></div><div className="creator-plan"><Crown size={16}/> FREE CREATOR <span>DEMO</span></div></div><div className="studio-grid"><section className="studio-panel profile-panel"><div className="panel-heading"><div><h2>Artist profile</h2><p>Make your music identity yours.</p></div><UserRound size={19}/></div><div className="profile-preview"><div className="avatar avatar-xl avatar-violet">AM</div><div><strong>{artistName || "Your Artist Name"}</strong><span>Independent AIMIX creator</span></div></div><label className="field-label">Artist name<input value={artistName} onChange={e=>setArtistName(e.target.value)} maxLength={60}/></label><label className="field-label">Artist bio<textarea value={bio} onChange={e=>setBio(e.target.value)} rows="4" maxLength={500}/></label><button className="secondary-button full-button" onClick={()=>notify("Your profile changes are saved in this local demo.")}>Save profile</button></section>
    <section className="studio-panel upload-panel"><div className="panel-heading"><div><h2>Prepare a release</h2><p>Add your track details and AI credits.</p></div><Upload size={19}/></div><form onSubmit={submitRelease}><label className="field-label">Track or release title<input value={uploadTitle} onChange={e=>setUploadTitle(e.target.value)} placeholder="Give your music a name" required/></label><label className="field-label">AI music generator<select value={uploadTool} onChange={e=>setUploadTool(e.target.value)}><option>Suno AI</option><option>Udio</option><option>Riffusion</option><option>Stable Audio</option><option>Other approved tool</option><option>Multiple tools / AI-assisted</option></select></label><label className="field-label">Audio file <input ref={fileRef} type="file" accept="audio/mpeg,audio/wav,audio/flac,audio/mp4" onChange={e=>{if(e.target.files?.[0]) notify(`${e.target.files[0].name} selected for this demo.`);}}/><small className="field-help">MP3, WAV, FLAC, or M4A. File selection is local only in this prototype.</small></label><label className="rights-check"><input type="checkbox" checked={rights} onChange={e=>setRights(e.target.checked)}/><span>I confirm I have the necessary rights and permissions for the audio, artwork, samples, and any third-party material I intend to distribute.</span></label><div className="rights-note"><ShieldCheck size={16}/><span>AI generator terms vary by plan and creation date. AIMIX does not independently verify licenses in this demo.</span></div><button className="primary-button full-button" type="submit"><Upload size={16}/> Save private draft</button><small className="field-help">This demo saves release metadata locally. It does not upload, publish, or distribute audio.</small></form></section></div>
    <section className="studio-panel drafts-panel"><div className="panel-heading"><div><h2>Your releases</h2><p>Private drafts and release preparation.</p></div><Disc3 size={19}/></div>{drafts.length ? drafts.map((d,i)=><div className="draft-row" key={i}><div className="draft-icon"><Music2 size={18}/></div><div><strong>{d.title}</strong><span>{d.tool}</span></div><span className="draft-status">{d.status}</span></div>) : <div className="empty-drafts"><Music2 size={26}/><strong>No releases yet</strong><span>Your private drafts will appear here.</span></div>}</section>
    <section className="creator-upgrade"><div><div className="eyebrow">GROW WHEN YOU'RE READY</div><h2>More tools for your next chapter.</h2><p>Optional creator plans can add advanced analytics and expanded release tools.</p></div><button className="secondary-button" onClick={()=>notify("Membership checkout is not enabled in this prototype.")}>Compare creator plans <ChevronRight size={16}/></button></section>
  </>;
}

createRoot(document.getElementById("root")).render(<App />);
