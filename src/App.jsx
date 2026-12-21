import './App.css';

const songs = [
  {
    title: 'ES IST FÜR UNS EINE ZEIT ANGEKOMMEN',
    
    author: 'Rolf und die Winterlandkinder Musik: Volksweise, Text: P. Hermann',
    
    verses: [`Es ist für uns eine Zeit angekommen, 
    die bringt uns eine große Freud. Es ist für uns eine Zeit angekommen,
     die bringt uns eine große Freud.`,
    
    `Übers schneebeglänzte Feld
    wandern wir, wandern wir
    durch die weite, weiße Welt.`,
    
    `Es schlafen Bächlein und See unterm Eise,
    es träumt der Wald einen tiefen Traum.`]
    },
{
title: 'LEISE RIESELT DER SCHNEE',
author: 'Volksweise | Bearbeitung: John O’Brien Docker / Rolf Zuckowski',
verses: []
},
{
title: 'IHR KINDERLEIN KOMMET',
author: 'Volksweise | Bearbeitung: J. O’Brien Docker / R. Zuckowski',
verses: []
},
{
title: 'O DU FRÖHLICHE',
author: '',
verses: []
},
{
title: 'ALLE JAHRE WIEDER',
author: 'Text: Wilhelm Hey | Musik: Friedrich Silcher',
verses: []
},
{
title: 'KLING GLÖCKCHEN',
author: '',
verses: []
},
{
title: 'SÜSSER DIE GLOCKEN NIE KLINGEN',
author: '',
verses: []
},
{
title: 'IN DER WEIHNACHTSBÄCKEREI',
author: 'Musik und Text: Rolf Zuckowski',
verses: []
},
{
title: 'FELIZ NAVIDAD',
author: '',
verses: []
},
{
title: 'STILLE NACHT, HEILIGE NACHT',
author: '',
verses: []
}
];

function Song({ song }) {
return (
<article className="song">
<h2 className="song-title">
{song.title}
</h2>

  {song.author && (
    <p className="song-author">
      {song.author}
    </p>
  )}

  <div className="song-lyrics">
    {song?.verses.map((verse, index) => (
      <p className="song-verse" key={index}>
        {verse}
      </p>
    ))}
  </div>
  <hr />
</article>
);
}

function App() {
return (
<main className="songs-container">
{songs.map((song, index) => (
<Song song={song} key={index} />
))}
</main>
);
}

export default App;