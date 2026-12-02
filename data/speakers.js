/* ==========================================================================
   LOVB COACH SUMMIT — SPEAKERS
   --------------------------------------------------------------------------
   Source: "Speaker Bios" Google Doc + "Schedule (with titles)" sheet tab.

   Each speaker:
   {
     name: "Full Name",
     title: "Role, Organization",
     bio: ["Paragraph one.", "Paragraph two."],   // keep it to 1–2 short paragraphs
     sessions: [
       // `session` must match an `id` on a schedule item in data/events.js
       { session: "wed-s2", room: "Room 212A", talk: "Optional talk title" }
     ]
   }

   The Schedule page counts the speakers in each session and lists the rooms,
   so you only need to add people here.
   ========================================================================== */

window.SUMMIT = window.SUMMIT || {};

window.SUMMIT.SPEAKERS = [
  /* ---------------- Wednesday · Session 2 ---------------- */
  {
    name: "Dustin Watten",
    title: "Founder, Libero Academy · USA Volleyball National Team (2009–2021)",
    bio: [
      "A libero for the U.S. Men's National Team, Dustin Watten won gold at the 2015 FIVB World Cup and bronze at the 2018 World Championship, and played professionally in Poland, Germany, France, Brazil and Finland across nearly two decades.",
      "An AVCA Second Team All-American at Long Beach State who set the school's single-season digs record, Dustin created noezybuckets and the Libero Academy, running clinics, club partnerships and mentoring liberos on the technical, tactical and emotional side of the game."
    ],
    sessions: [
      { session: "wed-s2", room: "Hemisfair Ballroom C1", talk: "The Root of Float Serve Anxiety: Building More Self-Efficient and Confident Passers (Part 1)" },
      { session: "wed-s5", room: "Hall 3 · Court 1", talk: "The Root of Float Serve Anxiety, Part 2: On-Court Q&A + Technical Breakdown" }
    ]
  },
  {
    name: "Adam Rollman",
    title: "Recruiting Coordinator, Roots Volleyball",
    bio: [
      "Adam Rollman brings a decade of Division I coaching to the club side, with stops at Dartmouth, UAlbany, Missouri State, Central Michigan and Jacksonville along the way.",
      "Named 2019 America East Coaching Staff of the Year after helping UAlbany claim its first conference title in eight years and reach the NCAA Tournament, he has coached six First Team all-conference athletes and now works with coaches and recruits at Roots."
    ],
    sessions: [{ session: "wed-s2", room: "Room 212A", talk: "How Constraints Make Us Better" }]
  },
  {
    name: "Alex Simons",
    title: "Performance Analyst, University of Texas",
    bio: [
      "Alex Simons spent 34 years at Microsoft, rising to Corporate Vice President before retiring in 2025. Alongside that career, Alex coached club volleyball for 16 years at Sudden Impact Volleyball Club in Bellevue, Washington, and was on the University of Washington staff in 2022.",
      "Today Alex is the Performance Analyst for Texas women's volleyball, turning match data into competitive advantage, and writes the NCAA volleyball stats blog overqualifiedassistant.com."
    ],
    sessions: [{ session: "wed-s2", room: "Room 212B", talk: "10 Things I Learned from Statistical Analysis That Made Me a Better Coach, in Less Than 5 Minutes" }]
  },
  {
    name: "Eduardo Fiallos",
    title: "Coordinator of Client Education, VolleyStation",
    bio: [
      "Eduardo Fiallos develops learning curriculum and onboarding materials for VolleyStation users and provides statistical and technical insights to volleyball coaches, analysts and fans.",
      "He is also a writer, presenter, coach developer and mentor who writes on Substack at inspiringcoaches.us. He holds an M.A. in learning sciences and human development and has more than three decades of coaching experience."
    ],
    sessions: [{ session: "wed-s2", room: "Room 214AB", talk: "Seek, Steal, Start Small: A Framework for Growing as a Coach" }]
  },

  /* ---------------- Wednesday · Session 3 ---------------- */
  {
    name: "Dr. Steve Nowicki",
    title: "Charles Howard Candler Professor Emeritus of Psychology, Emory University",
    bio: [
      "Dr. Steve Nowicki is a clinical psychologist with decades of research at Emory University, studying how unspoken cues drive trust, connection and performance.",
      "His work helps coaches read athletes more accurately, strengthen team chemistry and improve on-court communication."
    ],
    sessions: [{ session: "wed-s3", room: "Hemisfair Ballroom C1", talk: "Why We Should Pay More Attention to Birthdays as We Age If We Want to Be Better Coaches" }]
  },
  {
    name: "Ben Bahr",
    title: "Executive Director, Iowa United Volleyball",
    bio: [
      "Ben Bahr leads Iowa United, the LOVB junior club that planned for 12 to 15 teams in its first year and instead fielded 35 teams and roughly 400 athletes, growth that led to a 93,000-square-foot home in Iowa City.",
      "Before returning to club volleyball, he worked in Division I as technical coordinator at Baylor and assistant coach and recruiting coordinator at SMU. He was an analyst for the 2024 U21 USA Beach team, earning FIVB gold and bronze medals."
    ],
    sessions: [{ session: "wed-s3", room: "Room 212A", talk: "Build a Club Brand Families Trust" }]
  },
  {
    name: "Alexis Cormier",
    title: "Assistant Director & Director of Training, SC Rockstar Volleyball Club",
    bio: [
      "With over 20 years at SC Rockstar and a collegiate career at Cal State Northridge, Alexis brings deep experience and a passion for developing athletes as the director of training at the Mac in Southern California."
    ],
    sessions: [{ session: "wed-s3", room: "Room 212B", talk: "The Impact of Confidence: Empowering Athletes On and Off the Court" }]
  },
  {
    name: "Brian Thornton",
    title: "Assistant Coach, LOVB Austin · 2012 U.S. Olympian",
    bio: [
      "Brian Thornton is an assistant coach for LOVB Austin and a 2012 U.S. Olympian who went to the London Games as a setter. With Team USA he won gold at the 2009 and 2010 Pan American Cups and later served as a national team assistant coach, including with the U.S. Men through the Tokyo Olympics.",
      "At UC Irvine he was a two-time All-American, won the 2007 national championship and graduated as the program's all-time assists leader."
    ],
    sessions: [{ session: "wed-s3", room: "Room 214AB", talk: "Presenting with Max Holt" }]
  },
  {
    name: "Max Holt",
    title: "USA Volleyball National Team · 2016, 2020, 2024 Olympian",
    bio: [
      "Max Holt starred as a middle blocker for the U.S. Men's National Team after leading Penn State to the 2008 NCAA title and earning multiple AVCA First Team All-American honors.",
      "He represented the U.S. at three straight Olympics, winning bronze in 2016 and 2024, along with gold at the FIVB World League and World Cup and a pro career in Italy, Russia and China."
    ],
    sessions: [{ session: "wed-s3", room: "Room 214AB", talk: "Presenting with Brian Thornton" }]
  },

  /* ---------------- Wednesday · Session 4 ---------------- */
  {
    name: "Charlie Sullivan",
    title: "Head Coach, Springfield College Men's Volleyball",
    bio: [
      "Now in his 29th season at Springfield College, Charlie Sullivan has built one of the most decorated programs in men's collegiate volleyball: 12 national championships and a 568-209 record, second all-time in NCAA Division III wins.",
      "A five-time AVCA National Coach of the Year, he also coaches the USA Volleyball Boys U19 National Team and teaches sports psychology as a professor of physical education."
    ],
    sessions: [{ session: "wed-s4", room: "Hemisfair Ballroom C1", talk: "Coaching a Kid in 2026" }]
  },
  {
    name: "Genny Volpe",
    title: "Head Coach, Rice University Volleyball",
    bio: [
      "Now in her 23rd season leading Rice, Genny Volpe is the winningest coach in program history by percentage, with six conference titles, nine NCAA Tournament appearances and 2025 American Conference Coach of the Year honors.",
      "A four-year letterwinner and two-time captain at Texas A&M, she has coached 16 All-Americans and was inducted into the Rice Athletics Hall of Fame in 2023."
    ],
    sessions: [
      { session: "wed-s4", room: "Room 212A", talk: "In Between Two Titles" },
      { session: "thu-s9", room: "Hemisfair Ballroom C1", talk: "Both Sides of the Net: Moms on Leading Teams and Raising Families" }
    ]
  },
  {
    name: "Jackie Cline",
    title: "Co-Director, Elite Volleyball Training Center",
    bio: [
      "Jackie Cline is co-director of Elite Volleyball Training Center in Plain City, Ohio, which has grown from 10 members in 2007 to 46 teams across two Columbus-area locations. She oversees the club's 10U–18U coaches and runs an In-House League for more than 750 athletes ages 7–14.",
      "She played at Ohio State, reaching the NCAA Sweet Sixteen and Elite Eight, and is a featured presenter in The Art of Coaching Volleyball's Club Management Guide."
    ],
    sessions: [{ session: "wed-s4", room: "Room 212B", talk: "Are You a Kid at Heart? Teaching 12U Volleyball in a Fast, Fun, Fundamentals-First Environment" }]
  },
  {
    name: "Glenna Bianchin",
    title: "National Director of Recruiting & Athlete Experience, LOVB",
    bio: [
      "Glenna Bianchin leads national college recruiting and oversees the athlete experience across LOVB's youth club network, with the goal of every athlete leaving with a clear path after high school.",
      "A former college player, college coach and club recruiting coordinator, she brings perspective from every side of the recruiting process."
    ],
    sessions: [{ session: "wed-s4", room: "Room 214AB", talk: "Roster Math: How the Portal, Fifth Years, and Revenue Share Are Reshaping Recruiting" }]
  },
  {
    name: "Melissa Boice",
    title: "Girls Co-Director, SC Rockstar",
    bio: [
      "Melissa Boice was named 2024 USA Volleyball Junior Girls Indoor Coach of the Year and coached her team to the 2023 USAV 17 Open national title. She leads club operations, coach education, player development and college recruiting at SC Rockstar.",
      "A four-year setter at Pepperdine, she led the Waves to four NCAA Tournaments and three Sweet 16s."
    ],
    sessions: [{ session: "wed-s4", room: "Room 214AB", talk: "Roster Math: How the Portal, Fifth Years, and Revenue Share Are Reshaping Recruiting" }]
  },
  {
    name: "Carol Price-Torok",
    title: "Head Coach, UTSA Volleyball",
    bio: [
      "Named the seventh head coach in UTSA history in 2021, Carol Price-Torok returned to the program where she began her Division I coaching career.",
      "A four-year letterwinner at Texas A&M, she spent eight seasons as associate head coach at Arkansas and six as head coach at Bradley, where she was named 2018 Missouri Valley Conference Coach of the Year."
    ],
    sessions: [{ session: "wed-s4", room: "Hall 3 · Court 3", talk: "Dig, Transition, Progression" }]
  },
  {
    name: "Nick Del Bianco",
    title: "Co-Founder & Movement Specialist, Arm Swing Academy",
    bio: [
      "Nick Del Bianco is the co-founder of Arm Swing Academy, a former Canadian National Team and professional player, and the arm swing consultant for the USA Men's National Team.",
      "ASA has worked with over 50 clubs and 20 college programs, giving coaches practical tools to help athletes hit harder and stay healthier."
    ],
    sessions: [{ session: "wed-s4", room: "Hall 3 · Court 1", talk: "The Science and Art of Developing a Better Arm Swing" }]
  },

  /* ---------------- Wednesday · Session 5 ---------------- */
  {
    name: "Dr. Brooke Rundle",
    title: "Certified Mental Performance Consultant® & Founder, Headstrong Mindset",
    bio: [
      "Dr. Brooke Rundle is a Certified Mental Performance Consultant® and Licensed Professional Counselor who works with club, collegiate and professional volleyball programs on mental resilience, focus, performance anxiety and team cohesion.",
      "A former All-American setter at UC Santa Barbara, she led the Gauchos to back-to-back Elite Eights and played professionally in Slovenia and the Netherlands."
    ],
    sessions: [{ session: "wed-s5", room: "Room 212B", talk: "Using Improv to Improve Athlete Communication and Build Team Cohesion" }]
  },
  {
    name: "Kaiao Nahale-a",
    title: "Head Coach, Western Oregon University · Culture Coordinator, Athena Volleyball Academy",
    bio: [
      "Kaiao Nahale-a is the head women's volleyball coach at Western Oregon University and Culture Coordinator at Athena Volleyball Academy, with previous college stops at Lewis & Clark, Concordia-Portland and Saint Martin's.",
      "A Hawaii native, he founded Live Aloha Volleyball Academy (LAVA) and coaches by one philosophy: \"Good people first. Good volleyball second.\""
    ],
    sessions: [{ session: "wed-s5", room: "Room 212A", talk: "How to Leverage Social Media for Coaching and Club Success" }]
  },
  {
    name: "Gabriella \"Ella\" Dooley",
    title: "Founder, S.A.F.E. (Sports Are For Everyone) · LOVB Club Athlete Council",
    bio: [
      "Ella Dooley is a volleyball, cross-country and track athlete from the Austin area who founded S.A.F.E. (Sports Are For Everyone), an initiative to make youth sports more inclusive for neurodivergent athletes.",
      "She serves on the LOVB Club Athlete Council, and her goal is to help coaches look beyond behavior so every athlete is coached, challenged and valued for exactly who they are."
    ],
    sessions: [{ session: "wed-s6", room: "Room 212B", talk: "What Are We Missing? Coaching Neurodivergent Athletes" }]
  },
  {
    name: "Helen Lin Walker",
    title: "Head Coach, A5 Volleyball Club",
    bio: [
      "Helen Lin Walker is the 14-1s head coach and a master coach at A5, where she was named AVCA 14s Coach of the Year. She has won multiple national championships and is also head coach at Marietta High School in Atlanta."
    ],
    sessions: [
      { session: "wed-s5", room: "Hall 3 · Court 3", talk: "Read, Move, Angle: Developing Serve Receive" },
      { session: "fri-c2", room: "Room 212A" }
    ]
  },
  {
    name: "David Gil",
    title: "Chief Sports Scientist, VERT",
    bio: [
      "David Gil leads the sports science work at VERT, the wearable platform that measures jump height and landing impact in real time for volleyball programs around the world.",
      "With a background in exercise science, physiology and biomechanics, he runs VERT's movement clinics teaching athletes to \"land how you load.\""
    ],
    sessions: [{ session: "wed-s6", room: "Hall 3 · Court 1", talk: "What Goes Up… How to Teach and Improve Athlete Landings for All Jumps at Every Level" }]
  },

  /* ---------------- Wednesday · Session 6 ---------------- */
  {
    name: "Melissa Wolter",
    title: "Head Coach, University of West Florida Volleyball",
    bio: [
      "In more than two decades at West Florida, Melissa Wolter has become the winningest coach in Gulf South Conference history, with 14 conference tournament titles, 17 regular-season titles and 19 straight NCAA Tournament appearances.",
      "She has coached 32 AVCA All-Americans, been named GSC Coach of the Year ten times and spent 17 years in the USA Volleyball High Performance pipeline."
    ],
    sessions: [{ session: "wed-s6", room: "Room 212A", talk: "Presenting with Haley Case" }]
  },
  {
    name: "Haley Case",
    title: "Head Coach, University of Indianapolis Volleyball",
    bio: [
      "Haley Case is the head coach at the University of Indianapolis. In two seasons, she has led the Greyhounds to back-to-back NCAA regional appearances. Her 2026 team went 26-6, the program's most wins since its 2012 regional title, and produced two AVCA All-Americans.",
      "Before UIndy, she was the 2021 AVCA Assistant Coach of the Year at West Florida. A three-time All-American middle blocker at Wheeling, she won the 2015 NCAA Division II national championship, was named 2016 Atlantic Region Player of the Year and later played professionally in Germany."
    ],
    sessions: [
      { session: "wed-s6", room: "Room 212A", talk: "Presenting with Melissa Wolter" },
      { session: "thu-s9", room: "Hemisfair Ballroom C1", talk: "Both Sides of the Net: Moms on Leading Teams and Raising Families" }
    ]
  },
  {
    name: "Jordan Watson",
    title: "Club Registered Dietitian & Coach, Tampa United Volleyball Academy",
    bio: [
      "Jordan Watson, RDN, CDCES, is a Registered Dietitian with BayCare and the Performance Dietitian and Coach for Tampa United Volleyball Academy, where she has provided nutrition education to club athletes for five years.",
      "A former NCAA Division II player at Alaska Anchorage, she regularly speaks on sports nutrition for youth athletes and mindful eating."
    ],
    sessions: [{ session: "wed-s6", room: "Room 214AB", talk: "The Language of Fuel: Understanding RED-S and Building Positive Nutrition Conversations" }]
  },
  {
    name: "Sean Huiet",
    title: "Head Coach, Texas State Volleyball",
    bio: [
      "Now in his seventh season leading Texas State, Sean Huiet is 134-59 overall and became the fastest head coach in program history to reach 100 wins.",
      "He has taken the Bobcats to back-to-back NCAA Tournaments and, counting 14 seasons on staff in San Marcos, has been part of 12 conference championships."
    ],
    sessions: [{ session: "wed-s5", room: "Room 214AB" }]
  },
  {
    name: "Rachel Ferguson",
    title: "Associate Head Coach & Recruiting Coordinator, UNC Chapel Hill Volleyball",
    bio: [
      "Rachel Ferguson joined Carolina Volleyball in 2023 and leads the program's recruiting, following four seasons at Lipscomb.",
      "A four-year setter at Heidelberg University, she has worked with the USA Volleyball Collegiate National Team and was named to the AVCA Thirty Under 30 class of 2021."
    ],
    sessions: [{ session: "wed-s6", room: "Hall 3 · Court 3", talk: "Setting" }]
  },
  {
    name: "Amir Lugo-Rodriguez",
    title: "Assistant Coach, Long Beach State Men's Volleyball · SC Rockstar Volleyball Club",
    bio: [
      "Amir Lugo-Rodriguez helped Team USA win gold at the 2026 FIVB Girls U17 World Championship without dropping a set.",
      "A 2017 AVCA First Team All-American middle blocker at Long Beach State, he has coached at Cal, Northwestern, USC and UCLA, and has coached club at SC Rockstar since 2013."
    ],
    sessions: [{ session: "wed-s6", room: "Hemisfair Ballroom C1", talk: "Culture by Design: How to Build It, Keep It, and Plan Your Season Around It" }]
  },

  /* ---------------- Thursday · Session 7 ---------------- */
  {
    name: "Giannis Athanasopoulos",
    title: "Head Coach, LOVB Nebraska",
    bio: [
      "Giannis Athanasopoulos has led the Czechia National Team since 2019, earning two FIVB Challenger Cup medals and back-to-back Volleyball Nations League appearances.",
      "At Hungary's Vasas Óbuda he won five straight league titles and four Hungarian Cups, and he previously led Germany's Allianz MTV Stuttgart to the 2018-19 Bundesliga title."
    ],
    sessions: [{ session: "thu-s7", room: "Hemisfair Ballroom C1", talk: "How I Build Culture in My Team" }]
  },
  {
    name: "Tree Beeckman",
    title: "Founder & President, Tree Roots Culture Consulting",
    bio: [
      "After 21 years coaching from high school through Division I, Theresa \"Tree\" Beeckman moved into culture and leadership consulting in 2015.",
      "She speaks to teams, coaches and organizations nationwide on team culture, communication and leadership, and is the author of Win Deep: Rooted Insights on Team Culture."
    ],
    sessions: [
      { session: "thu-s7", room: "Room 212A", talk: "Win Deep: Bring Your Team Culture to Life" },
      { session: "sat-panel", room: "Room 212A" }
    ]
  },
  {
    name: "Alyssa D'Errico",
    title: "Beth Launiere Endowed Head Volleyball Coach, University of Utah",
    bio: [
      "Named Utah's head coach in December 2025, Alyssa D'Errico helped take the Utes from 11-19 to 25-6 in a single year as associate head coach.",
      "A libero at Penn State, she won four straight NCAA titles (2007–2010) and was named 2011 NCAA Woman of the Year."
    ],
    sessions: [{ session: "thu-s7", room: "AVCA Hall 4 Court" }]
  },
  {
    name: "Hudson Bates",
    title: "Associate Head Director & Beach Director, Elite Volleyball Training Center",
    bio: [
      "Hudson Bates is Associate Head Club Director and Head Beach Program Director at Elite VBTC.",
      "As Associate Head Coach and Recruiting Coordinator for Ohio State Men's Volleyball, he helped produce multiple top-10 recruiting classes, conference titles in 2023 and 2024, and 10 All-Americans."
    ],
    sessions: [{ session: "thu-s7", room: "AVCA Beach Court", talk: "Beach Volleyball Cognitive and Competitive Warmup Games" }]
  },

  /* ---------------- Thursday · Session 8 ---------------- */
  {
    name: "Nicolas Szerszen",
    title: "Assistant Coach, Ohio State Men's Volleyball",
    bio: [
      "One of the most decorated players in men's college volleyball, Nicolas Szerszen led Ohio State to back-to-back NCAA titles in 2016 and 2017 and was a three-time national player of the year.",
      "After eight seasons in Poland's PlusLiga, he returned to Ohio State as an assistant coach in 2026. The AVCA's International Player of the Year award bears his name."
    ],
    sessions: [
      { session: "thu-s8", room: "Hemisfair Ballroom C1", talk: "VolleyKids: The European Framework of U12 Volleyball" },
      { session: "fri-c3", room: "Room 212A", talk: "VolleyKids: The European Framework of U12 Volleyball" }
    ]
  },
  {
    name: "Jimmy Lundgren",
    title: "Associate Head Coach, UC San Diego Volleyball",
    bio: [
      "A San Diego native, Jimmy Lundgren joined UC San Diego in 2026 after six seasons at the University of San Diego, where the Toreros made five NCAA Tournaments and the 2022 Final Four.",
      "A two-time AVCA Thirty Under 30 honoree, he has helped develop a National Player of the Year and 15 All-Americans."
    ],
    sessions: [{ session: "thu-s8", room: "Room 212A", talk: "Facing Adversity Head On: Life Lessons from a Car Crash" }]
  },
  {
    name: "Karmen \"Kiki\" Kočar",
    title: "Assistant Coach, LOVB Nebraska",
    bio: [
      "Kiki Kočar joined LOVB Nebraska for 2026-27 after five seasons as Giannis Athanasopoulos's first assistant at Vasas Óbuda, winning five straight Hungarian league titles.",
      "A setter who played professionally for more than 15 years across Europe, she represented Slovenia internationally."
    ],
    sessions: [{ session: "thu-s8", room: "AVCA Hall 4 Court", talk: "Out-of-System Setting and Recycling" }]
  },
  {
    name: "Dennis Del Valle",
    title: "Assistant Coach, LOVB Nebraska",
    bio: [
      "Dennis Del Valle joined LOVB Nebraska's staff for 2026-27. At Penn State he was a four-time AVCA All-American, an NCAA champion and the program's career digs leader.",
      "A longtime libero for Puerto Rico, he won a NORCECA Continental Championship and played in three World Championships."
    ],
    sessions: [{ session: "thu-s8", room: "AVCA Hall 4 Court", talk: "Out-of-System Setting and Recycling" }]
  },
  {
    name: "TJ Staples",
    title: "Executive Director & Beach Coach, DaKine LOVB",
    bio: [
      "TJ Staples is Executive Director at DaKine Volleyball Club and the 2023 USAV Hall of Fame Girls Beach Coach of the Year, with multiple national titles and over 70 athletes placed in top Division I beach programs.",
      "His science-backed coaching helps players move smarter, faster and more efficiently on the sand."
    ],
    sessions: [{ session: "thu-s8", room: "AVCA Beach Court", talk: "Small Courts, Big Reps: Training Large Without Sacrificing Quality" }]
  },

  /* ---------------- Thursday · Session 9 ---------------- */
  {
    name: "Morgan Thomas",
    title: "Associate Head Coach & Recruiting Coordinator, TCU Volleyball",
    bio: [
      "Morgan Thomas has helped take TCU to the NCAA Tournament in all four of her seasons in Fort Worth, a program record.",
      "A record-setting middle blocker at USC Upstate, she was named to the AVCA Thirty Under 30 class of 2019 and joined the AVCA Board of Directors in 2026."
    ],
    sessions: [
      { session: "thu-s9", room: "Hemisfair Ballroom C1", talk: "Both Sides of the Net: Moms on Leading Teams and Raising Families" },
      { session: "fri-c1", room: "Room 212A", talk: "Level Up the Basics: How Serve and Pass Get More Specific as Athletes Climb" }
    ]
  },
  {
    name: "Terri Purichia",
    title: "Founder & Director, UNION Volleyball Club",
    bio: [
      "Terri Purichia co-founded UNION Volleyball Club in New Albany, Indiana, one of the winningest programs in the Louisville Metro area, and has coached Providence High School to five IHSAA state titles.",
      "A former Xavier player, she is Indiana's most decorated state championship coach among active volleyball coaches."
    ],
    sessions: [{ session: "thu-s9", room: "Hemisfair Ballroom C1", talk: "Both Sides of the Net: Moms on Leading Teams and Raising Families" }]
  },
  {
    name: "Scarlett Molina",
    title: "Founder & Executive Director, Iowa Impact Volleyball",
    bio: [
      "Scarlett Molina founded Iowa Impact Volleyball Club, won the 2022 USAV Girls Junior National Championship in the 16 Freedom division and received LOVB's Grow the Game Award in 2025.",
      "A Lincoln, Nebraska native, she played Division I volleyball at Drake."
    ],
    sessions: [{ session: "thu-s9", room: "Hemisfair Ballroom C1", talk: "Both Sides of the Net: Moms on Leading Teams and Raising Families" }]
  },
  {
    name: "Shelby Sawyer",
    title: "Director of Operations, Iowa Impact Volleyball Club",
    bio: [
      "Now in her 13th year of coaching, Shelby Sawyer is Director of Operations at Iowa Impact and head coach of its 16-1 Elite team, and co-founded the Club Ignit Select Beach program.",
      "A Nebraska native, she played Division I volleyball at Drake."
    ],
    sessions: [{ session: "thu-s9", room: "Hemisfair Ballroom C1", talk: "Both Sides of the Net: Moms on Leading Teams and Raising Families" }]
  },
  {
    name: "Kristen Kelsay",
    title: "Head Coach, Michigan State Volleyball",
    bio: [
      "Kristen Kelsay returned to her alma mater as Michigan State's head coach in December 2024, and her first season brought the program's most wins since 2017.",
      "A two-time captain and Academic All-American setter for the Spartans, she is an AVCA Thirty Under 30 honoree."
    ],
    sessions: [{ session: "thu-s9", room: "Room 212A", talk: "The Importance of Values in Leadership" }]
  },
  {
    name: "TJ Sanders",
    title: "Olympian & Offensive Coordinator, Team Canada Volleyball",
    bio: [
      "A two-time Olympian for Canada, TJ Sanders is offensive coordinator and setter coach for Canada's Women's National Team, which qualified for its first Olympics in 32 years.",
      "He founded the mental performance business Elite Resilience and VYLO Volleyball, a player and coach development platform."
    ],
    sessions: [{ session: "thu-s9", room: "AVCA Hall 4 Court", talk: "Becoming a More Technically Efficient Setter" }]
  }
];
