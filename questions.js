// Each question has a prompt, accepted answers, and optional media.
const questions = [
{category:'TV intros',prompt:'Which TV show is this intro from?',answers:['The Fresh Prince of Bel-Air','Fresh Prince of Bel Air','The Prince of Bel Air','Prince of Bel Air'],audio:'audio/intro.mp3'},
{category:'Music',prompt:'What’s the title of this song? By which artist?',fields:[{label:'Song title',answers:["Heaven Knows I’m Miserable Now"]},{label:'Artist',answers:['The Smiths','Smiths']}],audio:'audio/heaven.mp3'},
{category:'Music • sung by us',prompt:'Which song is being performed here (title of the song)?',answers:['Toxic'],audio:'audio/vito.mp3'},
{category:'Music • sung by us',prompt:'Which song is being performed here (title of the song)?',answers:['Feel Good Inc'],audio:'audio/miri.mp3'},
{category:'Movies • badly explained',prompt:'Which movie is this?\n\nA socially isolated and highly devoted bureaucrat develops a crush and inadvertently triggers the collapse of an established consumer economy.',answers:['WALL-E','WALL E','WALLE']},
{category:'Music • dramatic reading',prompt:'Which song is being read here?',answers:['Wrecking Ball'],audio:'audio/reading-miri.mp3'},
// Add Stan’s reading here once the song is chosen.
{category:'Music • unnecessarily academic',prompt:'Which song is described here?\n\nA woman expresses dissatisfaction with the efficiency of the heterosexual matching market and demands immediate divine intervention.',answers:['Where Is My Husband']},
{category:'Album covers',prompt:'What is the name of this album? Who is the artist?',image:'images/album1.jpg',fields:[{label:'Album',answers:['Illmatic']},{label:'Artist',answers:['Nas']}]},
{category:'Album covers',prompt:'What is the name of this album? Who is the artist?',image:'images/album2.jpg',fields:[{label:'Album',answers:['The Miseducation of Lauryn Hill','Miseducation of Lauryn Hill']},{label:'Artist',answers:['Lauryn Hill','Ms Lauryn Hill']}]},
{category:'Literature',prompt:'The answer to the ultimate question of life, the universe and everything?',answers:['42','forty two']},
{category:'Movies',prompt:'Which movie is this screenshot from?',image:'images/movie.jpg',answers:['The Devil Wears Prada','Devil Wears Prada']},
{category:'Villains • lawyer’s defence',prompt:'Which villain is this lawyer defending?\n\nMy client is a decorated military veteran, a widowed father of two and a committed advocate of order and stability, living with a chronic respiratory condition.',answers:['Darth Vader','Anakin Skywalker']},
{category:'Villains • lawyer’s defence',prompt:'Which villain is this lawyer defending?\n\nMy client merely wanted to provide affordable clothing made from locally sourced materials.',answers:['Cruella de Vil','Cruella']},
{category:'Song titles • synonyms',prompt:'Which song title is expressed through these synonyms?\n\nReeks of Adolescent Ghost',answers:['Smells Like Teen Spirit']},
{category:'Song titles • synonyms',prompt:'Which song title is expressed through these synonyms?\n\nJogging in an Ascending Direction',answers:['Running Up That Hill']},
{category:'Fictional dating profiles',prompt:'Whose dating profile is this?\n\nSelf-made entrepreneur (don’t ask too many questions though how please). Waterfront property. Love hosting. Looking for something serious, ideally with someone I already met years ago. Your marital status is not a dealbreaker.',answers:['Jay Gatsby','Gatsby','The Great Gatsby']},
{category:'Complete the lyrics',prompt:'Which words complete these lyrics?\n\nHello darkness, my BLANK',answers:['old friend']},
{category:'Movie quotes',prompt:'From which movie is this quote? Say “Auf Wiedersehen” to your nazi balls.',answers:['Inglourious Basterds','Inglorious Basterds']},
{category:'Book quotes',prompt:'Which book is this quote from?\n\n“We accept the love we think we deserve.”',answers:['The Perks of Being a Wallflower','Perks of Being a Wallflower']},
{category:'Famous people',prompt:'Who are we looking for? Green: birthplace and year. Red: place and year of death.',image:'images/map.jpg',answers:['Napoleon','Napoleon Bonaparte','Napoleon I']},
{category:'Famous people',prompt:'Who is shown here?',image:'images/portrait.jpg',answers:['Audrey Hepburn']}
];
