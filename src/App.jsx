import './App.css';

const songs = [
  {
    title: 'ES IST FÜR UNS EINE ZEIT ANGEKOMMEN',
    
    author: 'Rolf und die Winterlandkinder Musik: Volksweise, Text: P. Hermann',
    
    verses: [`Es ist für uns eine Zeit angekommen, 
    die bringt uns eine große Freud. 
    Es ist für uns eine Zeit angekommen, 
    die bringt uns eine große Freud. 
    
    Übers schneebeglänzte Feld 
    wandern wir, wandern wir
     durch die weite, weiße Welt. 
    
    Es schlafen Bächlein und See unterm Eise, 
    es träumt der Wald einen tiefen Traum. 
    Es schlafen Bächlein und See unterm Eise, 
    es träumt der Wald einen tiefen Traum. 
    Durch den Schnee, der leise fällt, 
    wandern wir, wandern wir 
    durch die weite, weiße Welt. 
    
    Vom hohen Himmel ein leuchtendes Schweigen
    erfüllt die Herzen mit Seligkeit. 
    Vom hohen Himmel ein leuchtendes Schweigen 
    erfüllt die Herzen mit Seligkeit. 
    
    Unterm sternbeglänzten Zelt 
    wandern wir, wandern wir 
    durch die weiße, weite Welt.`]
    },
{
title: 'LEISE RIESELT DER SCHNEE',
author: 'Volksweise/ Bearb.: John O’Brien Docker/Rolf Zuckowski',
verses: [
  `Leise rieselt der Schnee, 
  still und starr ruht der See, 
  weihnachtlich glänzet der Wald. 
  Freue dich, ’s Christkind kommt bald! 
  
  In den Herzen wird’s warm, 
  still schweigt Kummer und Harm, 
  Sorge des Lebens verhallt. 
  Freue dich, 's Christkind kommt bald! 
  
  Bald ist heilige Nacht, 
  Chor der Engel erwacht, 
  hört nur, wie lieblich es schallt: 
  Freue dich, 's Christkind kommt bald! 
  Freue dich, 's Christkind kommt bald!`
]
},
{
title: 'IHR KINDERLEIN KOMMET',
author: 'Volksweise | Bearbeitung: J. O’Brien Docker / R. Zuckowski',
verses: [
  `Ihr Kinderlein, kommet, 
  o kommet doch all’, 
  zur Krippe her kommet 
  in Bethlehems Stall, 
  und seht, was in dieser 
  hochheiligen Nacht, 
  der Vater im Himmel 
  für Freude uns macht! 
  
  O seht in der Krippe, 
  im nächtlichen Stall, 
  seht hier bei des Lichtleins 
  hellglänzendem Strahl, 
  in reinlichen Windeln 
  das himmlische Kind 
  viel schöner und holder, 
  als Engel es sind. 
  
  Da liegt es, das Kindlein, 
  auf Heu und auf Stroh! 
  Maria und Josef 
  betrachten es froh. 
  Die redlichen Hirten 
  knien betend davor, 
  hoch oben schwebt jubelnd 
  der Engelein Chor.`
]
},
{
title: 'O DU FRÖHLICHE',
author: '',
verses: [
  `O du fröhliche, o du selige, 
  gnadenbringende Weihnachtszeit! 
  Welt ging verloren, 
  Christ ist geboren: 
  Freue, freue dich, o Christenheit! 
  
  O du fröhliche, o du selige, 
  gnadenbringende Weihnachtszeit! 
  Christ ist erschienen, 
  uns zu versühnen: 
  Freue, freue dich, o Christenheit! 
  
  O du fröhliche, o du selige, 
  gnadenbringende Weihnachtszeit! 
  Himmlische Heere 
  jauchzen Dir Ehre: 
  Freue, freue dich, o Christenheit!`
]
},
{
title: 'ALLE JAHRE WIEDER',
author: 'Text: Wilhelm Hey Musik: Friedrich Silcher',
verses: [
  `Alle Jahre wieder 
  kommt das Christuskind 
  auf die Erde nieder 
  wo wir Menschen sind. 
  
  Kehrt mit seinem Segen
  ein in jedes Haus .
  Geht auf allen Wegen 
  mit uns ein und aus. 
  
  Steht auch mir zur Seite 
  still und unerkannt,
  dass es treu mich leite 
  an der lieben Hand.`
]
},
{
title: 'KLING GLÖCKCHEN',
author: '',
verses: [
  `Kling, Glöckchen, klingelingeling, 
  kling, Glöckchen, kling! 
  Lasst mich ein, ihr Kinder, 
  ist so kalt der Winter, 
  öffnet mir die Türen, 
  lasst mich nicht erfrieren. 
  Kling, Glöckchen, klingelingeling, 
  kling, Glöckchen, kling! 
  
  Kling, Glöckchen, klingelingeling, 
  kling, Glöckchen, kling! 
  Mädchen hört und Bübchen, 
  macht mir auf das Stübchen, 
  bring’ euch milde Gaben, 
  sollt’ euch dran erlaben. 
  Kling, Glöckchen, klingelingeling, 
  kling, Glöckchen, kling! 
  
  Kling, Glöckchen, klingelingeling, 
  kling, Glöckchen, kling! 
  Hell erglüh’n die Kerzen, 
  öffnet mir die Herzen, 
  will drin wohnen fröhlich, 
  frommes Kind, wie selig. 
  Kling, Glöckchen, klingelingeling, 
  kling, Glöckchen, kling!`
]
},
{
title: 'Süßer die Glocken nie klingen',
author: '',
verses: [
  `Süßer die Glocken nie klingen 
  als zu der Weih nachtszeit.
  Süßer die Glocken nie klingen ’s 
  ist, als ob Engelein singen 
  wieder von Frieden und Freud, 
  wie sie gesungen in seliger Nacht, 
  wie sie ge sungen in seliger Nacht. 
  Glocken mit heiligem Klang, 
  klinget die Erde entlang!
  
  O, wenn die Glocken erklingen, 
  schnell sie das Christkindlein hört, 
  tut sich vom Himmel dann schwingen 
  eilig hernieder zur Erd, 
  segnet den Vater, die Mutter, das Kind, 
  segnet den Vater, die Mutter, das Kind.
  Glocken mit heiligem Klang, 
  klinget die Erde entlang! 
  
  Klinget mit lieblichem Schalle 
  über die Meere noch weit, 
  dass sich erfreuen doch alle 
  seliger Weihnachtszeit. 
  Alle aufjauchzen mit herrlichem Klang, 
  alle aufjauchzen mit herrlichem Klang. 
  Glocken mit heiligem Klang, 
  klinget die Erde entlang! `
]
},
{
title: 'IN DER WEIHNACHTSBÄCKEREI',
author: 'Musik und Text: Rolf Zuckowski',
verses: [
  `In der Weihnachtsbäckerei 
  gibt es manche Leckerei. 
  Zwischen Mehl und Milch 
  macht so mancher Knilch 
  eine riesengroße Kleckerei. 
  In der Weihnachtsbäckerei, 
  in der Weihnachtsbäckerei. 
  
  Wo ist das Rezept geblieben 
  von den Plätzchen, die wir lieben? 
  Wer hat das Rezept verschleppt? 
  Na, dann müssen wir es packen, 
  einfach frei nach Schnauze backen. 
  Schmeiß den Ofen an - und ran! 
  
  In der Weihnachtsbäckerei ... 
  
  Brauchen wir nicht Schokolade, 
  Honig, Nüsse und Sukkade 
  und ein bisschen Zimt? 
  Das stimmt. 
  Butter, Mehl und Milch verrühren, 
  zwischendurch einmal probieren, 
  und dann kommt das Ei - vorbei! 
  
  In der Weihnachtsbäckerei ... 
  
  Bitte mal zur Seite treten, 
  denn wir brauchen Platz zum Kneten. 
  Sind die Finger rein? Du Schwein! 
  Sind die Plätzchen, die wir stechen, 
  erst mal auf den Ofenblechen, 
  warten wir gespannt - verbrannt. 
  
  In der Weihnachtsbäckerei …`
]
},
{
title: 'FELIZ NAVIDAD',
author: '',
verses: [
  `Feliz Navidad, Feliz Navidad, 
  Feliz Navidad, prospero año y felicidad! 
  Feliz Navidad, Feliz Navidad, 
  Feliz Navidad, prospero año y felicidad! 
  
  I wanna wish you a merry christmas, 
  I wanna wish you a merry christmas, 
  I wanna wish you a merry christmas, 
  from the bottom of my heart! 
  
  Feliz Navidad, Feliz Navidad, 
  Feliz Navidad, prospero año y felicidad! 
  Feliz Navidad, Feliz Navidad, 
  Feliz Navidad, prospero año y felicidad! 
  
  We wanna wish you a merry christmas, 
  We wanna wish you a merry christmas, 
  We wanna wish you a merry christmas, 
  from the bottom of our heart! 
  
  Feliz Navidad, Feliz Navidad, 
  Feliz Navidad, prospero año y feliy navidad! 
  Feliz Navidad, Feliz Navidad, 
  Feliz Navidad, prospero año y feliy navidad! 
  
  Wir wünschen euch eine Frohe Weihnacht‘ 
  Wir wünschen euch eine Frohe Weihnacht‘ 
  Wir wünschen euch eine Frohe Weihnacht‘ 
  und ein gutes Neues Jahr! 
  Wir wünschen euch eine Frohe Weihnacht‘ 
  Wir wünschen euch eine Frohe Weihnacht‘ 
  Wir wünschen euch eine Frohe Weihnacht‘ 
  und ein gutes Neues Jahr!`
]
},
{
title: 'STILLE NACHT, HEILIGE NACHT',
author: '',
verses: [
  `Stille Nacht, heilige Nacht! 
  Alles schläft, einsam wacht 
  Nur das traute, hochheilige Paar. 
  Holder Knabe im lockigen Haar, 
  Schlaf in himmlischer Ruh, 
  Schlaf in himmlischer Ruh. 
  
  Stille Nacht, heilige Nacht! 
  Gottes Sohn, o wie lacht 
  Lieb aus deinem göttlichen Mund, 
  Da uns schlägt die rettende Stund, 
  Christ, in deiner Geburt, 
  Christ, in deiner Geburt. 
  
  Stille Nacht, Heilige Nacht! 
  Hirten erst kundgemacht, 
  Durch der Engel Halleluja. 
  Tönt es laut von fern und nah:
   Christ, der Retter ist da, 
  Christ, der Retter ist da!`
]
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
  <br />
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