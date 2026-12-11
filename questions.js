const questions = [
  {
    "category": "TV intros",
    "prompt": "Which TV show is this intro from?",
    "answers": [
      "The Fresh Prince of Bel-Air",
      "Fresh Prince of Bel Air",
      "The Prince of Bel Air",
      "Prince of Bel Air"
    ],
    "audio": "audio/intro.mp3?v=5"
  },
  {
    "category": "Movies • badly explained",
    "prompt": "This is a rather bad description of a movie. Which movie are we talking about?",
    "answers": [
      "WALL-E",
      "WALL E",
      "WALLE"
    ],
    "clue": "A socially isolated and highly devoted bureaucrat develops a crush and inadvertently triggers the collapse of an established consumer economy."
  },
  {
    "category": "Famous people",
    "prompt": "Which historical figure are we looking for?",
    "image": "images/map.png?v=5",
    "answers": [
      "Napoleon",
      "Napoleon Bonaparte",
      "Napoleon I"
    ],
    "clue": "Purple marks the birthplace and year of birth; pink marks the place and year of death.",
    "clueClass": "map-note"
  },
  {
    "category": "Music",
    "prompt": "What’s the title of this song? By which artist?",
    "fields": [
      {
        "label": "Song title",
        "answers": [
          "Heaven Knows I’m Miserable Now",
          "Heaven Knows I Am Miserable Now"
        ]
      },
      {
        "label": "Artist",
        "answers": [
          "The Smiths",
          "Smiths"
        ]
      }
    ],
    "audio": "audio/heaven.mp3?v=5"
  },
  {
    "category": "Fictional dating profiles",
    "prompt": "Which fictional character does this dating profile belong to?",
    "answers": [
      "Jay Gatsby",
      "Gatsby",
      "The Great Gatsby"
    ],
    "clue": "Self-made entrepreneur (please don’t ask how I made my money). Waterfront property. Love hosting. Looking for something serious, ideally with someone I already met years ago. Your marital status is not a dealbreaker."
  },
  {
    "category": "Album covers",
    "prompt": "This is the cover of an (amazing) album. What’s the name of the album? And by which artist?",
    "image": "images/album1.jpg",
    "fields": [
      {
        "label": "Album",
        "answers": [
          "Illmatic"
        ]
      },
      {
        "label": "Artist",
        "answers": [
          "Nas"
        ]
      }
    ]
  },
  {
    "category": "Villains • lawyer’s defence",
    "prompt": "Which villain is this lawyer defending?",
    "answers": [
      "Darth Vader",
      "Anakin Skywalker"
    ],
    "clue": "My client is a decorated military veteran, a widowed father of two and a committed advocate of order and stability, living with a chronic respiratory condition."
  },
  {
    "category": "Complete the lyrics",
    "prompt": "Can you complete these lyrics?",
    "answers": [
      "old friend"
    ],
    "fields": [
      {
        "label": "Missing words",
        "answers": [
          "old friend"
        ]
      },
      {
        "label": "Song title",
        "answers": [
          "The Sound of Silence",
          "Sounds of Silence"
        ]
      },
      {
        "label": "Artist",
        "answers": [
          "Simon and Garfunkel",
          "Simon & Garfunkel"
        ]
      }
    ],
    "clue": "Hello darkness, my ______________",
    "followup": "What’s the title of the song? And who is it by?"
  },
  {
    "category": "Movies",
    "prompt": "Which movie is this screenshot from?",
    "image": "images/movie.jpg?v=3",
    "answers": [
      "The Devil Wears Prada",
      "Devil Wears Prada"
    ]
  },
  {
    "category": "Music • unnecessarily academic",
    "prompt": "Which song is described here?",
    "answers": [
      "Where Is My Husband"
    ],
    "clue": "A woman expresses dissatisfaction with the efficiency of the heterosexual matching market and demands immediate divine intervention."
  },
  {
    "prompt": "Which book is represented by these emojis?",
    "clue": "🐇 ⏱️ 🕳️ 🎩 ♥️ 👑 💤",
    "answers": [
      "Alice",
      "Alice in Wonderland",
      "Alice’s Adventures in Wonderland",
      "Alice Adventures in Wonderland",
      "Alice Adventure in Wonderland",
      "Alices Adventure in Wonderland",
      "Alice’s Adventure in Wonderland",
      "Alice in the Wonderland",
      "Les Aventures d’Alice au pays des merveilles",
      "Alice au pays des merveilles"
    ]
  },
  {
    "category": "Song titles • synonyms",
    "prompt": "Song titles, but expressed in synonyms. Can you work out the actual title?",
    "answers": [
      "Smells Like Teen Spirit"
    ],
    "clue": "Reeks of Adolescent Ghost"
  },
  {
    "category": "Literature",
    "prompt": "The answer to the ultimate question of life, the universe and everything?",
    "answers": [
      "42",
      "forty two",
      "forty-two",
      "fortytwo"
    ]
  },
  {
    "category": "Book quotes",
    "prompt": "Which book (also a movie) is this quote from?",
    "answers": [
      "The Perks of Being a Wallflower",
      "Perks of Being a Wallflower"
    ],
    "clue": "“We accept the love we think we deserve.”"
  },
  {
    "category": "Album covers",
    "prompt": "This is the cover of an album. What’s the name of the album? And by which artist?",
    "image": "images/album2.jpg",
    "fields": [
      {
        "label": "Album",
        "answers": [
          "The Miseducation of Lauryn Hill",
          "Miseducation of Lauryn Hill"
        ],
        "loose": true
      },
      {
        "label": "Artist",
        "answers": [
          "Lauryn Hill",
          "Ms Lauryn Hill"
        ],
        "loose": true
      }
    ]
  },
  {
    "category": "Villains • lawyer’s defence",
    "prompt": "Which villain is this lawyer defending?",
    "answers": [
      "Cruella de Vil",
      "Cruella"
    ],
    "contains": [
      "cruella",
      "cruela"
    ],
    "clue": "My client merely wanted to provide affordable clothing made from locally sourced materials."
  },
  {
    "category": "Music • dramatic reading",
    "prompt": "This is a dramatic reading of a famous song. Do you recognise it? We are looking for the title of the song. We also accept the original artist as an answer.",
    "answers": [
      "Flowers",
      "Miley Cyrus"
    ],
    "audio": "audio/flowers.m4a?v=8"
  },
  {
    "category": "Music • dramatic reading",
    "prompt": "This is a dramatic reading of a famous song. Do you recognise it? We are looking for the title of the song. We also accept the original artist as an answer.",
    "answers": [
      "Umbrella",
      "Rihanna"
    ],
    "audio": "audio/umbrella.m4a?v=15"
  },
  {
    "category": "Movie quotes",
    "prompt": "From which movie is this quote?",
    "answers": [
      "Inglourious Basterds",
      "Inglorious Basterds"
    ],
    "italic": "Auf Wiedersehen",
    "clue": "Say Auf Wiedersehen to your nazi balls."
  }
];
