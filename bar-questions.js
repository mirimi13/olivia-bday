const questions = [
  {
    "prompt": "Song titles, but expressed in synonyms. Can you work out the actual title?",
    "clue": "Aqua Toilet",
    "image": null,
    "gridNumber": 1,
    "direction": "Down"
  },
  {
    "prompt": "Which historical figure are we looking for?",
    "clue": "Purple marks the birthplace and date of birth; pink marks the place and date of death.",
    "image": "map-v2.png",
    "gridNumber": 2,
    "direction": "Down"
  },
  {
    "prompt": "This is a rather bad description of a book series. Which one?",
    "clue": "Four minors with no political experience get involved in a civil war and end up heads of state when they just wanted to play a game.",
    "image": null,
    "gridNumber": 5,
    "direction": "Down"
  },
  {
    "prompt": "Which song is described in this unnecessarily academic way?",
    "clue": "A young man’s attempt to reconcile maternal expectations with the legal and existential consequences of a recently committed homicide.",
    "image": null,
    "gridNumber": 6,
    "direction": "Down"
  },
  {
    "prompt": "Which TV show is this quote from?",
    "clue": "“If I had a gun with two bullets and I was in a room with Hitler, Bin Laden, and Toby, I would shoot Toby… Twice.”",
    "image": null,
    "gridNumber": 9,
    "direction": "Down"
  },
  {
    "prompt": "Which word is missing from these lyrics?",
    "clue": "We’re just two lost souls swimming in a __________",
    "image": null,
    "gridNumber": 10,
    "direction": "Down"
  },
  {
    "prompt": "Whose fictional CV is this?",
    "clue": "Education: No documented formal qualifications\nPrevious employment: Carpenter\nManagement experience: Recruitment and supervision of 12 associates\nSkills: Public speaking, crisis catering, alternative medicine\nProfessional achievements: Established a global organisation with considerable posthumous growth",
    "image": null,
    "format": "cv",
    "gridNumber": 11,
    "direction": "Down"
  },
  {
    "prompt": "What is this album commonly known as? Omit the initial “The”.",
    "clue": "",
    "image": "b.jpg",
    "gridNumber": 13,
    "direction": "Down"
  },
  {
    "prompt": "This is a rather bad description of a book. Which book are we talking about?",
    "clue": "Two high-achieving students demonstrate that academic intelligence is not necessarily correlated with interpersonal competence. They spend years rather eating glass instead of being vulnerable.",
    "image": null,
    "gridNumber": 14,
    "direction": "Down"
  },
  {
    "prompt": "Which fictional character does this dating profile belong to?",
    "clue": "Small café owner. Complicated family dynamics. Recently developed an interest in Catholicism, which will probably not stick long-term. Emotionally speaking, my walls are up (with one notable exception).",
    "image": null,
    "gridNumber": 17,
    "direction": "Down"
  },
  {
    "prompt": "Which villain is being defended by their lawyer?",
    "clue": "My client has simply spent centuries attempting to recover a piece of jewellery that he personally crafted and never consented to part with.",
    "image": null,
    "gridNumber": 18,
    "direction": "Down"
  },
  {
    "prompt": "Whose fictional Google search history is this?",
    "clue": "08:32 – British Museum opening hours\n10:14 – why do I have no money\n11:42 – how to ask a friend for money without sounding desperate\n13:26 – how often should you wash your beard\n13:28 – homemade beard oil for people on a budget\n15:48 – which Hunger Games character am I quiz\n17:12 – how to stop getting distracted while writing\n19:32 – how to finish writing a book\n19:34 – how do you spell bourgoisie\n19:36 – how to overthrow the capitalist system\n23:59 – publisher deadline extension email template",
    "image": null,
    "gridNumber": 3,
    "direction": "Across"
  },
  {
    "prompt": "Whose fictional Google search history is this? Surname only.",
    "clue": "08:03 – Germany reparations calculator\n08:17 – how to politely tell world leaders they are economically illiterate\n08:19 – how to resign from an international peace conference\n08:21 – best restaurants in Versailles\n10:34 – why is everyone saving money during a recession\n11:52 – is Lydia Lopokova single\n11:54 – BuzzFeed quiz am I bisexual\n12:08 – BuzzFeed quiz am I bisexual accurate results\n12:23 – BuzzFeed quiz am I bisexual can I trust the result\n12:47 – how to explain to my boyfriend that I am getting married\n14:02 – how to professionally disagree with a colleague\n14:04 – why is Hayek so annoying\n18:32 – Virginia Woolf address\n18:34 – what to bring to a dinner party\n02:13 – stock market crash how to recover financially\n03:46 – i lost all my money in a stock market crash what should i do now",
    "image": null,
    "gridNumber": 4,
    "direction": "Across"
  },
  {
    "prompt": "Which band released this album? Omit the initial “The”.",
    "clue": "",
    "image": "a.jpg",
    "gridNumber": 7,
    "direction": "Across"
  },
  {
    "prompt": "Which book is represented by these emojis?",
    "clue": "🐍🐘 🎩 ✈️ 🌹 ⭐ 🦊",
    "image": null,
    "gridNumber": 8,
    "direction": "Across"
  },
  {
    "prompt": "This is the cover of an album. Who is the artist?",
    "clue": "",
    "image": "c.jpg",
    "gridNumber": 10,
    "direction": "Across"
  },
  {
    "prompt": "Which TV show is this quote from?",
    "clue": "“You don’t wash the towel, the towel washes you!”",
    "image": null,
    "gridNumber": 12,
    "direction": "Across"
  },
  {
    "prompt": "This is a rather bad description of a movie. Which movie are we talking about?",
    "clue": "A wife dies in front of her husband’s eyes and their only surviving son is left disabled after a brutal attack outside their home. Years later, the son is kidnapped, forcing the father to embark on a dangerous journey with the help of strangers to get him back.",
    "image": null,
    "gridNumber": 15,
    "direction": "Across"
  },
  {
    "prompt": "Which word is missing from this literary quote?",
    "clue": "“It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a __________.”",
    "image": null,
    "gridNumber": 16,
    "direction": "Across"
  },
  {
    "prompt": "Who is in this famous photograph?",
    "clue": "",
    "image": "d.jpg",
    "gridNumber": 19,
    "direction": "Across"
  },
  {
    "prompt": "Which fictional character does this dating profile belong to?",
    "clue": "Looking for someone who does not mind waiting for me. Love travelling with friends (they don’t though). Generally good at getting out of difficult situations that I personally created. Turning my friends into animals is not a deal breaker!!",
    "image": null,
    "gridNumber": 20,
    "direction": "Across"
  },
  {
    "prompt": "Song titles, but expressed in synonyms. Can you work out the actual title?",
    "clue": "Waltzing Monarch",
    "image": null,
    "gridNumber": 21,
    "direction": "Across"
  },
  {
    "prompt": "Which fictional character does this dating profile belong to?",
    "clue": "Self-employed consultant. Minor drug problem, especially when I am bored. Currently sharing a flat with a doctor. Excellent at reading people, considerably less interested in their feelings. No need to tell me about yourself, I’ve probably worked it out already. Looking for someone intellectually stimulating. The bar is unfortunately quite high.",
    "image": null,
    "gridNumber": 22,
    "direction": "Across"
  }
];
