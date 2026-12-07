// Case study: Sidequesting. Rendered by src/pages/StudyStory.jsx. Still in progress.
// Sources: the FigJam board (personas, journey maps, summary of opportunities, assumptions,
// MVP priorities, four sketched directions), the Figma file Project3_prototype4 (Home options
// A/B/C with notes, decision log, test plan, Prototype 4, colour systems, the gap list) and the
// repo feliciatiffany/side-questing (the coded app, its catalog rules and GAPS.md).
// Section shape and block kinds are the same as src/studies/meetup.js.
const M = "/media/study/sidequesting";

export default {
  slug: "sidequesting",
  title: "How might free time in New York turn into something memorable?",
  hook: "In progress. I’m still building and testing Sidequest, so this page grows with it.",
  meta: [
    { label: "Date", value: "Oct 2026 – now" },
    { label: "Stacks", value: ["Figma, FigJam", "React, TypeScript", "Storybook"] },
    { label: "Category", value: ["Product Design", "Design Engineering"] },
  ],
  cover: {
    type: "video",
    src: `${M}/thumbnail.mp4`,
    alt: "Sidequest app screens drifting by: a review, a profile with trait progress, the map of Manhattan with sidequest pins, the Staten Island Ferry detail and its tasks at the location",
  },

  sections: [
    {
      label: "Overview",
      title: "New York has endless things to do. So why does free time still feel the same?",
      blocks: [
        { kind: "p", text: "Saved TikToks and Instagram posts about places to go rarely turn into real plans. There’s no shortage of things to do in New York. The hard part is knowing what’s worth it, right now, near you." },
        { kind: "p", text: "For this project I had to propose and build an MVP for a new product, working in code, not only in Figma. I started from one job to be done:" },
        { kind: "aside", title: "Job to be done", text: "“When I have free time in New York, I want to turn it into something memorable, so I feel like I’m actually living in the city.”" },
      ],
    },
    {
      title: "The ideas are everywhere, and that’s the problem",
      blocks: [
        { kind: "p", text: "Across the three personas and their journeys, the same four things kept getting in the way." },
        {
          kind: "quotes",
          items: [
            { text: "The hardest part isn’t filming, it’s finding what to film.", source: "Scattered: ideas live across TikTok, Instagram, Reddit, group chats and notes" },
            { text: "Will this disappoint me? Is it worth $30?", source: "Untrustworthy: hard to tell what’s real from what’s hyped or outdated" },
            { text: "Is there anything happening at 11pm on a Tuesday?", source: "Not personal: suggestions don’t fit a budget, a schedule or a comfort level" },
            { text: "Planning takes longer than the outing.", source: "Effort: deciding and getting friends to commit costs more than the sidequest" },
          ],
        },
      ],
    },
    {
      label: "Solution",
      title: "So I’m building Sidequest",
      blocks: [
        { kind: "p", text: "Sidequest is a map of small, slightly unhinged things to do around New York: a museum in a freight elevator, a room filled with dirt since 1977, a free ferry with the best skyline view. Each one shows up front how long it takes, what it costs and how hard it is. Say “Let’s go,” and the app walks you there, gives you a few tasks when you arrive, and lets you leave a tip for the next person." },
        {
          kind: "phones",
          items: [
            { src: `${M}/app-home-map.webp`, alt: "Home: a map of Manhattan with green sidequest pins and their XP, a level bar at the top, and a search with Under 1 hour, Open now and Free chips", label: "Find one near you, filtered by time, price and what’s open" },
            { src: `${M}/app-detail.webp`, alt: "Staten Island Ferry detail: a skyline photo, a free harbor ride with skyline views, +18XP Curiosity and +12XP Brave, 25 min, Easy, Free, and a Let’s go button", label: "Know the time, level and cost before you go" },
            { src: `${M}/app-at-location.webp`, alt: "At the Staten Island Ferry: the main sidequest is to take a picture of the ferry for +30 XP, with side sidequests to photograph the skyline from the deck and wait by the terminal windows", label: "Arrive, then do the main task and a few side ones" },
            { src: `${M}/app-friends.webp`, alt: "Friends feed with a sample post: Maya finished Staten Island Ferry, with a photo from the back deck and the tip “right side for the statue”", label: "See what friends finished, and their tips" },
          ],
        },
        { kind: "p", text: "Every sidequest you finish adds XP to your level and to three traits (Curiosity, Brave and Creative), so the next one already has a reason to happen." },
      ],
    },
    {
      label: "Research",
      title: "Who I’m building for",
      blocks: [
        { kind: "p", text: "I wrote three personas, each with a different reason they can’t turn free time into plans." },
        {
          kind: "cards",
          items: [
            { tag: "Social butterfly adventurer · 22 · design student", title: "Tiffany", points: ["Wants something new, a little unhinged and worth the money, in the gaps between classes and shifts.", "Feels she’s done it all, and sees the same recommendations everywhere.", "Hidden costs, and spots that look better online than in real life."] },
            { tag: "Routine breaker · 35 · restaurant manager", title: "Maximus", points: ["Free only late at night and on weekdays, when his friends are working.", "Most ideas assume a free weekend night, and he can’t tell what’s worth his one night off.", "Going alone feels awkward, and planning feels like more work after managing all day."] },
            { tag: "City storyteller · 45 · content creator", title: "Teresa", points: ["Needs niche spots nobody has covered yet, every week.", "Ideas are scattered across screenshots and notes, and trends get copied fast.", "Scouting takes hours, with no guarantee the place is worth filming."] },
          ],
        },
        { kind: "h", text: "Mapping their journeys" },
        { kind: "p", text: "For each persona I mapped the journey from hearing about something to coming back for more, with what they do, feel and struggle with at each step." },
        { kind: "wide", src: `${M}/journey-tiffany.webp`, alt: "Tiffany’s user journey map across Awareness, Consideration, Acquisition, Service and Loyalty, with sticky notes for her actions, goals, feelings, pain points and opportunities", caption: "Tiffany’s journey: bored and curious at the start, proud (“I found that”) at the end, and a lot of doubt in between." },
        { kind: "p", text: "The biggest drops were the same for all three: deciding whether something is worth it, and getting from a saved idea to actually going. That pointed me to honest details up front (price, time needed, real photos) and as little planning as possible." },
        { kind: "h", text: "What I’m assuming" },
        {
          kind: "list",
          items: [
            ["About people", "The barrier is knowing what to do and trusting it, not a lack of things to do. Cost and time are the main filters, especially for students. Going alone is a real barrier, so solo-friendly sidequests matter."],
            ["About the product", "Every sidequest can be described the same way (cost, time, vibe, how unhinged) so people can compare them quickly. Creators like Teresa will add sidequests if they get credit."],
            ["About the business", "Places and brands might pay to be featured, as long as it doesn’t hurt trust."],
          ],
        },
        { kind: "h", text: "What goes in the MVP" },
        {
          kind: "list",
          items: [
            ["MVP", "A sidequest feed for you, honest quest cards with filters, real reviews, “you know a lot” lore, one-tap plans, and a log of what you’ve done."],
            ["Next", "Ways to meet people, live updates (open now, how busy), progress and rewards."],
            ["Later", "Creator and community tools."],
          ],
        },
      ],
    },
    {
      label: "Ideas",
      title: "Four ways to find a sidequest",
      blocks: [
        { kind: "p", text: "I sketched four directions on paper, each with a different idea of what the app is." },
        {
          kind: "phones",
          items: [
            { src: `${M}/sketch-1.webp`, alt: "Paper sketch of direction 1: a filter-based home asking what’s your need, highlights by theme, a map with quests near you, a saved and did log, and a detail page", label: "1 · Filters, like shopping for clothes" },
            { src: `${M}/sketch-2.webp`, alt: "Paper sketch of direction 2: a social feed of what friends are doing and invites, posts that tag you, an event detail and a profile with posted and saved", label: "2 · Social, like a gallery or Pinterest" },
            { src: `${M}/sketch-3.webp`, alt: "Paper sketch of direction 3: tonight near you, swipe sidequest cards with Go, a detail with a map and step by step, more for you, and a profile of collected cards with a leaderboard", label: "3 · Swipe and collect cards" },
            { src: `${M}/sketch-4.webp`, alt: "Paper sketch of direction 4: a game inspired by Pokémon, with a map view and quest scores, a level 7 hopper profile with traits and badges, current quest objectives and inviting friends", label: "4 · A game: collect your score" },
          ],
        },
        { kind: "h", text: "Decision log: what kind of thing is a sidequest?" },
        { kind: "p", text: "There were good ideas in every direction. I started broad, with events and everything, and realized I first had to decide whether this is an event, an action, an activity or a gathering, because that decides the whole journey and which features make sense." },
        { kind: "p", text: "I chose sidequest, which comes down to three things: a time range (something you can do right now), an area on the map (something close to you), and stages (you start it, do it and finish it). Those three told me what to take from each sketch." },
        {
          kind: "merge",
          into: "Sidequest",
          items: [
            { from: "4 · Game", took: "A map with one sidequest card below it, the map moving to show how close it is", to: 1, screen: "Home" },
            { from: "1 · Filters", took: "Time, price and “open now” filters right on the map", to: 1, screen: "Home" },
            { from: "3 · Swipe", took: "A step-by-step journey after “Let’s go”, ending in a review", to: 2, screen: "The quest" },
            { from: "3 · Swipe", took: "A review that rates the fun and the vibe and leaves a tip, so the next person knows more", to: 3, screen: "Review" },
            { from: "4 · Game", took: "XP, levels, traits and badges, to make the next sidequest happen", to: 4, screen: "Profile" },
            { from: "2 · Social", took: "What friends finished, with their photos", to: 5, screen: "Friends" },
          ],
        },
      ],
    },
    {
      label: "Design",
      title: "Home: a map, a list or cards?",
      blocks: [
        { kind: "p", text: "Home decides everything, so I tried it four ways and wrote down what each was good at." },
        {
          kind: "phones",
          items: [
            { src: `${M}/home-option-map.webp`, alt: "Home as a full map with labelled cards on the pins: Little Red Lighthouse 4 minutes away, Mmuseumm, Roosevelt Island tram, Whispering gallery, and Popular this week", label: "Map with labels: a good overview, everything at once" },
            { src: `${M}/home-option-a.webp`, alt: "Option A: pins labelled with walk time and XP, and one card for Mmuseumm (Tribeca) with a photo, 6 min walk, 15–20 min, Easy, $ and Next or Let’s go", label: "A · One card: easy to read, and to try different places" },
            { src: `${M}/home-option-b.webp`, alt: "Option B: filter chips (Under 15 min, Free, Indoor, Easy) over the map, and a list of what’s near you right now", label: "B · Filters and a list: fast, but the dots say little and the photos are small" },
            { src: `${M}/home-option-c.webp`, alt: "Option C: sort by closest first, a dotted walking line to the nearest pin, and swipeable photo cards with walk time and XP", label: "C · Sort and swipe: the easiest for sorting" },
          ],
        },
        { kind: "p", text: "What people need is to see options fast, compare or filter them, and trust that it’s worth it before going. None of the four did all of that, so I combined them: the map for the overview with time and filter chips on top (B) for Tiffany, a list or photo-card view for Teresa, who browses visually (C and A), a card that always has the same layout (photo, name, hook, time, cost, XP) from A, and level progress in the header for Maximus, who needs a reason to come back." },
        { kind: "h", text: "From wireframes to Prototype 4" },
        { kind: "wide", src: `${M}/first-wireframes.webp`, alt: "The first coloured wireframes: a map with sidequest labels, Mmuseumm’s detail with Let’s go, 50 meters away, you’ve arrived, additional sidequests, +120 XP complete, a review with vibes and a helper tip, and a profile with traits", caption: "The first pass at the whole journey." },
        { kind: "wide", src: `${M}/prototype-4.webp`, alt: "Prototype 4 in grey: Home with the card and as a list, the detail, navigating, the Google Maps hand-off, arrived, at location with extra tasks and a photo task, quest complete with +120 XP, the review, and the profile", caption: "Prototype 4: the core flow in grey, the screens the coded app follows." },
      ],
    },
    {
      label: "Build",
      title: "Designing it in code",
      blocks: [
        { kind: "p", text: "The MVP had to work in code, so I built Sidequest as a mobile web app you can open on your phone, with a real map, location, the camera, and real places in New York. I built it with AI coding tools, and set the rules first so the app couldn’t make things up." },
        { kind: "wide", src: `${M}/coded-19-nov.webp`, alt: "Eighteen screens captured from the coded app on 19 November: map, list, filters, search, detail, navigating, the Google Maps hand-off, arrived, at location, photos, extra tasks, quest complete, review, saved, profile and add a sidequest", caption: "The coded app on 19 November, still grey, following Prototype 4." },
        {
          kind: "list",
          items: [
            ["Real places only", "22 places in the catalog, each fact traced to a source I opened. If a source doesn’t say it, the screen says “not known”. A Reddit comment is a comment, not the venue’s rule."],
            ["Checked every Friday", "Hours and prices change, so the catalog is re-read every week and anything no longer on the page is deleted."],
            ["Photos with a licence", "Every place photo is from Wikimedia Commons with a free licence, and the credit opens when you tap it."],
            ["Code first, Figma second", "Colours, spacing and type live in tokens in the code. Figma mirrors them, a script checks the two still match, and Storybook shows every component and the core flow."],
            ["A list of what’s still open", "Every gap between the Figma frames and the app (for example, how XP is actually earned) is written down with a decision or marked open."],
          ],
        },
        { kind: "h", text: "Sunset pop" },
        { kind: "p", text: "Once the flow worked, I gave it colour. I tried a few palettes built on Material 3 (Retro sunset, Tropical punch, Sunset pop). M3 darkens the main colour so white text passes contrast, so my orange came out darker than I picked. In Sunset pop I kept the bright tones and put dark text on top instead, so it stays bright and still readable." },
        { kind: "wide", src: `${M}/color-sunset-pop.webp`, alt: "Sunset pop palette: tangerine, aqua teal, mustard, pop pink and sky, with light and dark colour roles and a map home and profile shown in both modes", caption: "Sunset pop, in light and dark." },
      ],
    },
    {
      label: "Next",
      title: "What I’m testing next",
      blocks: [
        { kind: "aside", title: "Task", text: "“You have some free time right now and you’re a bit bored. Use the app to find something to do nearby, then go through it until it’s done.”" },
        {
          kind: "list",
          items: [
            ["Choosing", "What makes someone decide to go on a sidequest, and what’s missing when they’re choosing?"],
            ["Coming back", "Do the profile and the level feel interesting, and do they actually make people want to do another one?"],
            ["Reviewing", "Does it matter to ask how hard it was, or is how fun it was more important? Or both?"],
          ],
        },
        { kind: "p", text: "Still open: how XP is earned (the screens show it, but the rules aren’t decided), accounts, so scores aren’t only saved in one browser, and designs for the filters, the feed, the ranking and the profile journey, which exist in code but not in Figma yet." },
      ],
    },
    {
      label: "So far",
      title: "What I’m learning",
      blocks: [
        { kind: "p", text: "The biggest decision wasn’t a screen. It was deciding what a sidequest is: something you can do now, close by, with a start and an end. Once I had that, picking from four directions got much easier." },
        { kind: "p", text: "I also had to keep pulling myself back to a smaller scope: focus on what I want to fix, which is getting from free time to actually going, and leave the creator tools for later." },
        { kind: "p", text: "And designing in code changes what “done” means. A Figma frame can show five stars and +120 XP as placeholders. In the app, every fact has to come from a source, be labelled as sample, or the screen says “not known”." },
      ],
    },
  ],
};
