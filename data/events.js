/* ==========================================================================
   LOVB COACH SUMMIT — EVENT + SCHEDULE DATA
   --------------------------------------------------------------------------
   This is the ONLY file you need to edit to change dates, times, sessions,
   speakers, rooms, or courts. The page layout reads everything from here.

   Source: 2026 Summit room/schedule Google Sheet.

   HOW A SCHEDULE ITEM WORKS
   {
     start: "09:00",              // 24-hour time, Central Time
     end:   "10:00",              // optional — leave out for a single moment
     timeLabel: "Morning",        // optional — shown instead of the time (start still sets the order)
     type:  "session",            // session | court | education | meal | social | special | match | logistics
     title: "Session Title",
     speaker: "Speaker Name",     // optional
     location: "Room 212A",       // optional — shown as a big location label (use ["A", "B"] for two labels)
     description: "Short line.",  // optional — keep it to one sentence
     icon: "plane",               // optional — override the icon
                                  // (clock, court, notebook, food, glass, star, people, camera, plane)
     tbc: true                    // true = NOT CONFIRMED YET (shows a small "TBC" tag)
   }

   SPEAKER SESSIONS
   Give the item an `id` and `speakers: true`. Speakers and rooms come from
   data/speakers.js (match each speaker's `session` to this id):
   { start: "10:00", end: "10:50", type: "education", title: "Session 2",
     id: "wed-s2", speakers: true }

   SIMULTANEOUS SESSIONS without speaker data (breakouts in different rooms/courts)
   Use `tracks` instead of speaker/location. `title` on a track is optional:
   {
     start: "10:00", end: "10:50", type: "education", title: "Session 2",
     tracks: [
       { location: "Room 212A", speaker: "Speaker Name" },
       { location: "Room 212B", speaker: "Speaker Name" }
     ]
   }

   ⚠️ Anything marked `tbc: true` is still being confirmed in the sheet
   ("Available Space", names with "?", "Confirm logistics").
   When a detail is final, update it and delete `tbc: true`.
   ========================================================================== */

window.SUMMIT = window.SUMMIT || {};

/* Set to false to hide the small "TBC" tags on the live site. */
window.SUMMIT.SHOW_TBC_TAGS = true;

/* Every visit opens this Summit first, unless the link says ?event=… (Coach Summit is over). */
window.SUMMIT.DEFAULT_EVENT = "junior";

/* Announcement banners (top of every page).
   events: which Summit sees it. until: hides after this Central Time (YYYY-MM-DDTHH:MM). */
window.SUMMIT.ANNOUNCEMENTS = [
  { events: ["coach"], until: "2026-12-17T13:30",
    title: "AVCA Beach Court + AVCA Court 2:",
    text: "Go around to the main entrance on the first floor to get to Hall 3. We're in Hall 3 today. See you soon on the court!" },
  { events: ["coach"], until: "2026-12-17T23:59",
    title: "Reminder:",
    text: "Make sure you have your AVCA badge." },
  { events: ["junior"], until: "2026-12-18T09:00",
    title: "Check-in update:",
    text: "Junior Summit check-in is Friday morning, 7:30–9 AM in Room 210A. Breakfast is at 8 AM in Room 212A." }
];

/* Shared venue info (used by both events). */
window.SUMMIT.VENUE = {
  name: "Henry B. González Convention Center",
  city: "San Antonio, Texas",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Henry+B.+Gonzalez+Convention+Center+San+Antonio+TX",
  // Floor plan PDF. PLACEHOLDER: city's 2012 floor plans (no Hemisfair Ballroom / Halls 3–4).
  // Swap in AVCA's 2026 convention map when available (same file name, or update the path).
  floorPlan: "assets/maps/venue-map.pdf"
};

window.SUMMIT.EVENTS = [
  /* ======================================================================
     LOVB COACH SUMMIT — December 15–17, 2026
     ====================================================================== */
  {
    id: "coach",
    name: "LOVB Coach Summit",
    shortName: "Coach Summit",
    dateRange: "December 15–17, 2026",
    shortDates: "Dec 15–17",
    logo: "assets/logos/coach-summit-indigo.png",
    days: [
      {
        date: "2026-12-15", // Tuesday — Arrival Day
        items: [
          { start: "14:00", end: "17:00", type: "logistics", icon: "people",
            title: "Check-In + Registration",
            location: "Upstairs by the escalator",
            description: "Registration has moved upstairs by the escalator. Check in any time from 2 PM." },
          { start: "16:00", end: "17:00", type: "social", icon: "glass",
            title: "Cocktail Hour",
            location: "The LDR & Grotto (River Level)",
            description: "Presented by BSN. Meet the group. Food + drinks are covered from here through Thursday lunch." },
          { start: "18:00", end: "21:00", type: "special",
            title: "Impact Awards Banquet",
            location: "Hemisfair Ballroom C1",
            description: "Dinner and awards. Headshots available in the prefunction space." }
        ]
      },
      {
        date: "2026-12-16", // Wednesday
        items: [
          { start: "07:30", end: "08:30", type: "meal",
            title: "Breakfast",
            location: "Hemisfair Ballroom C1 Prefunction",
            description: "Grab-and-go continental breakfast, only served in front of Hemisfair Ballroom C1. Eat wherever you like, or bring it to the Christian Coaches Breakfast in Room 207AB." },
          { start: "07:30", end: "08:30", type: "social",
            title: "LOVB Christian Coaches Breakfast + Fellowship",
            location: "Room 207AB",
            description: "Optional. Pick up your grab-and-go breakfast in front of Hemisfair Ballroom C1 (the only food pick-up), then bring it to Room 207AB." },
          { start: "07:31", timeLabel: "All day", type: "logistics", icon: "camera",
            title: "Headshots",
            location: "Room 213A",
            description: "Drop in any time, 7:30 AM – 6 PM." },
          { start: "09:00", end: "09:50", type: "special",
            title: "Opening Session",
            location: "Hemisfair Ballroom C1",
            description: "Welcome. All attendees." },
          { start: "10:00", end: "10:50", type: "education", title: "Session 2",
            id: "wed-s2", speakers: true },
          { start: "11:00", end: "11:50", type: "meal",
            title: "For the LOVB of Financial Health: Let’s ACE it!",
            location: "Hemisfair Ballroom C1",
            description: "Chase Lunch & Learn: lunch with a presentation from Chase. All attendees." },
          { start: "12:00", end: "13:45", type: "match",
            title: "Team Practices",
            location: "Alamodome",
            description: "Walk over from the convention center." },
          { start: "14:00", end: "14:50", type: "education", title: "Session 3",
            id: "wed-s3", speakers: true },
          { start: "15:00", end: "15:50", type: "court", title: "Session 4",
            id: "wed-s4", speakers: true },
          { start: "16:00", end: "16:50", type: "court", title: "Session 5",
            id: "wed-s5", speakers: true },
          { start: "17:00", end: "17:50", type: "court", title: "Session 6",
            id: "wed-s6", speakers: true },
          { start: "17:40", end: "19:00", type: "meal",
            title: "Dinner + Bus to Frost Bank Arena",
            location: "Outside the Marriott Rivercenter · 101 Bowie St.",
            description: "Grab dinner at the bus pick-up, then ride to the pro match. Buses leave at 5:40, 6:00, 6:20, 6:40 and 7:00 PM. Arrive early: a full bus may leave ahead of schedule." },
          { start: "19:00", end: "21:00", type: "match",
            title: "Pro Match: LOVB Austin vs. LOVB Nebraska",
            location: "Frost Bank Arena",
            description: "Buses back to the hotel leave at 9:00 PM. Bus details are in the FAQ." },
          { start: "20:00", end: "22:15", type: "social",
            title: "AVCA Convention Kick-Off Party + Game Night",
            location: "Location TBA", tbc: true }
        ]
      },
      {
        date: "2026-12-17", // Thursday
        items: [
          { start: "08:00", end: "09:00", type: "meal",
            title: "AVCA Breakfast",
            location: "The LDR & Grotto (River Level)",
            description: "Continental breakfast, grab and go." },
          { start: "09:00", end: "09:50", type: "special",
            title: "Large Group Session + Pro Merch Giveaway",
            location: "Hemisfair Ballroom C1",
            description: "All attendees. Foundation session, followed by the pro merch giveaway. This replaces the afternoon Closing Session." },
          { start: "10:00", end: "10:50", type: "court", title: "Session 7",
            id: "thu-s7", speakers: true },
          { start: "11:00", end: "11:50", type: "court", title: "Session 8",
            id: "thu-s8", speakers: true },
          { start: "12:00", end: "12:40", type: "meal",
            title: "Lunch",
            location: "Hemisfair Ballroom C1" },
          { start: "12:45", end: "13:30", type: "court", title: "Session 9",
            id: "thu-s9", speakers: true },
          { start: "17:30", type: "match",
            title: "NCAA Semifinal 1",
            location: "Alamodome" },
          { start: "20:00", type: "match",
            title: "NCAA Semifinal 2",
            location: "Alamodome" }
        ]
      }
    ]
  },

  /* ======================================================================
     LOVB JUNIOR COACH SUMMIT — December 17–20, 2026
     (Separate event. Do not mix these items into the Coach Summit above.)
     ====================================================================== */
  {
    id: "junior",
    name: "LOVB Junior Coach Summit",
    shortName: "Junior Coach Summit",
    dateRange: "December 17–20, 2026",
    shortDates: "Dec 17–20",
    logo: "assets/logos/junior-summit-pink.png",
    days: [
      {
        date: "2026-12-17", // Thursday — Arrival Day
        items: [
          { start: "17:30", end: "21:00", timeLabel: "Arrival Day", type: "logistics", icon: "people",
            title: "Arrive in San Antonio",
            description: "Get settled. Check-in is tomorrow (Friday) morning, 7:30–9 AM in Room 210A." }
        ]
      },
      {
        date: "2026-12-18", // Friday — Junior Summit programming starts
        items: [
          { start: "07:30", end: "09:00", type: "logistics", icon: "people",
            title: "Check-In + Registration",
            location: "Room 210A",
            description: "Check in any time from 7:30 to 9 AM." },
          { start: "08:00", type: "meal", title: "Breakfast",
            location: "Room 212A" },
          { start: "09:30", end: "10:30", type: "education", title: "AVCA Education Sessions",
            description: "Your LOVB host picks the session and takes your group.",
            tracks: [
              { title: "AVCA Convention 101: What Every First-Time Attendee Needs to Know", location: "Room 214CD" },
              { title: "The Standard of Excellence: Championship Perspective and the Future of Coaching (AVCA Signature Conversation)", location: "Hemisfair Ballroom C1" }
            ] },
          { start: "10:45", end: "11:45", type: "education", title: "AVCA Education Session",
            tracks: [
              { title: "Vision Training for Volleyball", location: "Room 217AB" }
            ] },
          { start: "12:00", end: "13:00", type: "meal", title: "For the LOVB of Financial Health: Let’s ACE it!",
            location: "Room 212A",
            description: "Required for all attendees. Chase Lunch & Learn with your host group." },
          { start: "13:15", end: "14:15", type: "education", title: "AVCA Education Sessions",
            description: "Your LOVB host picks the session and takes your group.",
            tracks: [
              { title: "Semifinal Match Analysis", location: "Hemisfair Ballroom C1" },
              { title: "A Lifetime in Volleyball: Lessons, Leadership and Legacy", location: "Room 217AB" }
            ] },
          { start: "14:30", end: "15:30", type: "court", title: "AVCA On-Court Sessions",
            description: "Your LOVB host picks the session and takes your group.",
            tracks: [
              { title: "On-Court Session presented by USA Volleyball", location: "Hall 4 · Court 1" },
              { title: "Creating Chaos: Maximizing Court Time and Helping Athletes Work Through Pressure", location: "Hall 4 · Court 2" }
            ] },
          { start: "15:45", end: "16:45", type: "education", title: "AVCA Education Sessions",
            description: "Your LOVB host picks the session and takes your group.",
            tracks: [
              { title: "Defend the Court: Building a Better Defensive Team", location: "Hall 4 · Court 1" },
              { title: "Keynote: Legends and Leaders: Conversations with Volleyball's Greatest Minds", location: "Hemisfair Ballroom C1" }
            ] },
          { start: "17:00", end: "17:50", type: "education", title: "LOVB Session 1",
            id: "fri-c1", speakers: true },
          { start: "18:00", end: "18:50", type: "education", title: "LOVB Session 2",
            id: "fri-c2", speakers: true },
          { start: "19:15", end: "21:15", type: "meal",
            title: "Small Group Dinner",
            description: "Get-to-know-you dinner with your small group. Your host will share where you're eating." },
          { start: "20:30", type: "social",
            title: "adidas Party",
            location: { text: "Texas River Bar · 511 Villita St.", href: "https://www.google.com/maps/search/?api=1&query=Texas+River+Bar+511+Villita+St+San+Antonio+TX+78205" },
            description: "At the Texas River Bar, 511 Villita St., San Antonio, TX 78205. Tap the address for directions." }
        ]
      },
      {
        date: "2026-12-19", // Saturday
        items: [
          { start: "08:30", end: "09:30", type: "meal",
            title: "AVCA Breakfast Buffet",
            location: "Hall 4" },
          { start: "09:00", end: "10:00", type: "court", title: "AVCA On-Court Sessions",
            description: "Your LOVB host picks the session and takes your group.",
            tracks: [
              { title: "A New Perspective on Fundamentals Your Athletes May Be Missing", location: "Hall 4 · Court 1" },
              { title: "Canadian Developmental Model: Smashball to Tripleball to Volleyball", location: "Hall 4 · Court 2" }
            ] },
          { start: "10:15", end: "11:15", type: "education", title: "AVCA Education Session",
            tracks: [
              { title: "I Never Know Which Team I'm Going to Get: A Mental Game Plan for Building a Consistent Volleyball Team", location: "Room 217AB" }
            ] },
          { start: "11:30", end: "12:30", type: "court", title: "AVCA On-Court Sessions",
            description: "Your LOVB host picks the session and takes your group.",
            tracks: [
              { title: "Defensive Systems That Work at Speed: From Basic Structure to World-Level Reads", location: "Hall 4 · Court 1" },
              { title: "PUSH 1 Drill", location: "Hall 4 · Court 2" }
            ] },
          { start: "12:30", end: "14:00", type: "meal", title: "LOVB Lunch + Round Tables",
            location: "Room 212A",
            description: "With your host group." },
          { start: "14:15", end: "15:15", type: "education", title: "AVCA Education Sessions",
            description: "Your LOVB host picks the session and takes your group.",
            tracks: [
              { title: "Read, Move, Angle: Teaching Efficient Serve Receive Beyond Natural Talent", location: "Room 217AB" },
              { title: "More Than Coaching: The New Responsibilities of a Men's and Women's Volleyball Head Coach", location: "Room 217CD" }
            ] },
          { start: "15:30", end: "16:30", type: "education", title: "AVCA Education Sessions",
            description: "Your LOVB host picks the session and takes your group.",
            tracks: [
              { title: "Passing Path: 18 Concepts to Dominate Serve Receive", location: "Room 217AB" },
              { title: "Regaining Momentum: Simple Mindset Tools to Stay Relentless in Matches", location: "Room 217CD" },
              { title: "Building a Modern Player Development System: Metrics, Technology & Effective Coaching Strategies", location: "Room 214CD" }
            ] },
          { start: "16:45", end: "18:00", type: "education", title: "LOVB Panel",
            id: "sat-panel", speakers: true },
          { start: "18:15", end: "20:00", type: "meal",
            title: "Small Group Dinner with Your LOVB Host",
            description: "Dine-around dinner with your small group and host." }
        ]
      },
      {
        date: "2026-12-20", // Sunday
        items: [
          { start: "08:00", end: "09:00", type: "meal", title: "Breakfast",
            location: "Room 211" },
          { start: "09:00", end: "09:50", type: "special", title: "LOVB Closing Session",
            location: "Room 211" },
          { start: "10:00", end: "11:30", type: "logistics", icon: "plane",
            title: "Free Time + Hotel Check-Out",
            description: "Check out of the hotel and store your bags." },
          { start: "11:30", type: "meal", title: "Grab-and-Go Lunch",
            location: "Room 211" },
          { start: "12:00", type: "logistics", icon: "people",
            title: "Meet + Walk to the Game / FanFest",
            location: "Riverside Lobby",
            description: "Meet in the Riverside lobby, then we walk to the game and FanFest together." },
          { start: "13:00", type: "logistics", icon: "arrow",
            title: "Doors Open",
            location: "Alamodome" },
          { start: "14:30", type: "match",
            title: "NCAA Championship Match",
            location: "Alamodome" }
        ]
      }
    ]
  }
];
