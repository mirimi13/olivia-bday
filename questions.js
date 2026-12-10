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
    "prompt": "This is a rather bad description of a movie. Which one?\n\nA socially isolated and highly devoted bureaucrat develops a crush and inadvertently triggers the collapse of an established consumer economy.",
    "answers": [
      "WALL-E",
      "WALL E",
      "WALLE"
    ]
  },
  {
    "category": "Famous people",
    "prompt": "Which historical figure are we looking for?\n\nPurple marks the birthplace and year of birth; pink marks the place and year of death.",
    "image": "images/map.png?v=5",
    "answers": [
      "Napoleon",
      "Napoleon Bonaparte",
      "Napoleon I"
    ]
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
    "prompt": "Which fictional character does this dating profile belong to?\n\nSelf-made entrepreneur (please don’t ask how I made my money). Waterfront property. Love hosting. Looking for something serious, ideally with someone I already met years ago. Your marital status is not a dealbreaker.",
    "answers": [
      "Jay Gatsby",
      "Gatsby",
      "The Great Gatsby"
    ]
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
    "prompt": "Which villain is this lawyer defending?\n\nMy client is a decorated military veteran, a widowed father of two and a committed advocate of order and stability, living with a chronic respiratory condition.",
    "answers": [
      "Darth Vader",
      "Anakin Skywalker"
    ]
  },
  {
    "category": "Complete the lyrics",
    "prompt": "Can you complete these lyrics?\n\nHello darkness, my ______________\n\nWhat’s the title of the song? And who is it by?",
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
    ]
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
    "prompt": "Which song is described here?\n\nA woman expresses dissatisfaction with the efficiency of the heterosexual matching market and demands immediate divine intervention.",
    "answers": [
      "Where Is My Husband"
    ]
  },
  {
    "category": "Famous people",
    "prompt": "Who is shown here?",
    "image": "images/portrait.jpg",
    "answers": [
      "Audrey Hepburn"
    ]
  },
  {
    "category": "Song titles • synonyms",
    "prompt": "Song titles, but expressed in synonyms. Can you work out the actual title?\n\nReeks of Adolescent Ghost",
    "answers": [
      "Smells Like Teen Spirit"
    ]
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
    "category": "Music • sung by us",
    "prompt": "Which song is being performed here (title of the song)?",
    "answers": [
      "Toxic"
    ],
    "audio": "audio/performance.mp3",
    "pending": true
  },
  {
    "category": "Book quotes",
    "prompt": "Which book (also a movie) is this quote from?\n\n“We accept the love we think we deserve.”",
    "answers": [
      "The Perks of Being a Wallflower",
      "Perks of Being a Wallflower"
    ]
  },
  {
    "category": "Album covers",
    "prompt": "This is the cover of an (amazing) album. What’s the name of the album? And by which artist?",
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
    "prompt": "Which villain is this lawyer defending?\n\nMy client merely wanted to provide affordable clothing made from locally sourced materials.",
    "answers": [
      "Cruella de Vil",
      "Cruella"
    ],
    "contains": [
      "cruella",
      "cruela"
    ]
  },
  {
    "category": "Music • dramatic reading",
    "prompt": "This is a dramatic reading of a famous song. Do you recognise it? We are looking for the title of the song.",
    "answers": [
      "Wrecking Ball"
    ],
    "audio": "audio/reading-miri.mp3"
  },
  {
    "category": "Movie quotes",
    "prompt": "From which movie is this quote?\n\nSay Auf Wiedersehen to your nazi balls.",
    "answers": [
      "Inglourious Basterds",
      "Inglorious Basterds"
    ],
    "italic": "Auf Wiedersehen"
  },
  {
    "category": "Song titles • synonyms",
    "prompt": "Song titles, but expressed in synonyms. Can you work out the actual title?\n\nJogging to an ascending little mountain",
    "answers": [
      "Running Up That Hill"
    ]
  }
];
