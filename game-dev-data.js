/* Grade 7 Computer Science · Game Development unit (Scratch or MakeCode Arcade, at least 5 levels)
   Shared by the student page (game-dev.html) and the staff dashboard (sisd-design-and-computing/admin.html).
   Holds: the 9-week plan (+ optional week 10), the four stages and their workbook fields, step-by-step "how to" guides,
   hints and examples, the MakeCode Arcade toolkit (the Scratch toolkit and lessons are in scratch-academy.js),
   the assessment guide, the submit checks with their quality rules, the "why can't I submit?" diagnosis,
   and a read-only renderer for teachers. */
window.GD7 = (function(){
"use strict";
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const words = t => (String(t || "").trim().match(/[A-Za-z0-9À-ɏ'’-]+/g) || []).length;

/* MakeCode Arcade's default 16-colour palette (0 = transparent) */
const PALETTE = ["transparent","#ffffff","#ff2121","#ff93c4","#ff8135","#fff609","#249ca3","#78dc52","#003fad","#87f2ff","#8e2ec4","#a4839f","#5c406c","#e5cdc4","#91463d","#000000"];
const PAL_NAMES = ["Clear","White","Red","Pink","Orange","Yellow","Teal","Green","Blue","Light blue","Purple","Grey-pink","Dark purple","Beige","Brown","Black"];
/* level-map tiles */
const TILES = [
  { k:".", n:"Empty / sky",      c:"#dfe9f7", e:"" },
  { k:"W", n:"Wall / ground",    c:"#5c4033", e:"" },
  { k:"P", n:"Platform",         c:"#8b5a2b", e:"" },
  { k:"S", n:"Player start",     c:"#13a05a", e:"🙂" },
  { k:"G", n:"Goal / exit door", c:"#fff609", e:"🚪" },
  { k:"C", n:"Collectible",      c:"#ffd36b", e:"🪙" },
  { k:"E", n:"Enemy",            c:"#ff8a8a", e:"👾" },
  { k:"H", n:"Hazard (lava, spikes)", c:"#ff2121", e:"🔥" },
  { k:"U", n:"Power-up",         c:"#8e2ec4", e:"⭐" },
  { k:"K", n:"Key / switch",     c:"#87f2ff", e:"🔑" },
  { k:"B", n:"Boss",             c:"#a3172a", e:"👹" },
  { k:"~", n:"Water / slow zone", c:"#249ca3", e:"" }
];
const TILE = {}; TILES.forEach(t => TILE[t.k] = t);
const MAP_SIZES = [[16,12,"16 × 12 (one screen and a bit)"],[24,12,"24 × 12 (side-scroller)"],[32,12,"32 × 12 (long side-scroller)"],[20,20,"20 × 20 (top-down / maze)"]];

/* ---------- the four stages (each has its own super admin switch) ---------- */
const STAGES = [
  { n:1, key:"s1", icon:"💡", name:"Game Idea", weeks:"Weeks 1–2", crit:"A and B",
    intro:"Every real game starts on paper. Before you build anything, you will research games and real players, brainstorm ideas, choose the best one, pick your tool (Scratch or MakeCode Arcade) and write a full Game Idea Proposal for a game of at least five levels that someone else could read and picture." },
  { n:2, key:"s2", icon:"🗺", name:"Level Design", weeks:"Weeks 3–4", crit:"B",
    intro:"Now design every one of your five (or more) levels in detail: draw the map, place the start, the goal, enemies, hazards and collectibles, and explain what is new and why each level is harder than the one before." },
  { n:3, key:"s3", icon:"🛠", name:"Build & Test", weeks:"Weeks 5–8", crit:"C",
    intro:"Build your game in Scratch or MakeCode Arcade, following your plan. Get all five levels playable with simple shapes first, then add detail. Test after every change, keep a development diary and a test log, and fix your bugs as you go." },
  { n:4, key:"s4", icon:"🏆", name:"Playtest & Evaluate", weeks:"Week 9 (+ Week 10 showcase)", crit:"D",
    intro:"Let other people play your game. Collect their feedback, make improvements, and judge your game honestly against your own success criteria." }
];

/* ---------- the week-by-week plan ---------- */
const WEEKS = [
  { w:1, s:1, title:"What makes a great game?", sa:["b1","b2"],
    walt:"We are learning to research what makes games fun and how they are built from simple rules.",
    wilf:["I can name at least five game genres and give an example of each","I can describe a game's core loop, goal, controls and how you win or lose","I have analysed two existing games like a game designer","I have started my audience survey"],
    act:["Starter: name a game you love in one sentence: what do you DO over and over? (that's the core loop)","Watch and discuss: genres, goals, rules, feedback (score, sound, lives) and challenge","Play two games for at least 10 minutes each (Scratch → Explore → Games, or the MakeCode Arcade gallery) and take notes as you play","Fill in the Research table for both games, then ask the first person your audience survey questions","Scratch Academy: Beginner lessons 1 and 2 (homework if not finished)","Plenary: share one thing that makes a game fun and one thing that makes it frustrating"],
    hints:["Fun usually = a clear goal + a challenge that grows + quick feedback (sounds, points, effects).","Look for the core loop: e.g. jump → collect → avoid → reach the door → repeat on a harder level.","Write about what the game DOES, not just 'it's good'. Say WHY it's good."] },
  { w:2, s:1, title:"Pitch your game", sa:["b3","b4"],
    walt:"We are learning to develop and justify an original game idea for a target audience.",
    wilf:["I have finished my audience survey and written what my research taught me","I have brainstormed three ideas and justified the one I chose","My proposal explains genre, story, player, controls, how to win and lose, and an overview of at least five levels","I have written at least five success criteria that I can test","I have sketched my main character on the pixel grid"],
    act:["Starter: spin the Idea Generator three times and pick your favourite twist","Finish the audience survey and write your research summary: three decisions you made because of it","Brainstorm three different ideas, then choose one and explain why","Choose your tool (Scratch or MakeCode Arcade) and write your Game Idea Proposal: every box, in full sentences","Draw your main character on the 16 × 16 pixel grid","Write your success criteria and how you will test each one, then submit Stage 1","Scratch Academy: Beginner lessons 3 and 4"],
    hints:["Five short, polished levels beat ten unfinished ones. Each level can be just one screen.","Your pitch should make a friend say 'I want to play that!' in one sentence.","Success criteria must be testable: 'Level 2 has more enemies than Level 1' is testable; 'my game is fun' is not."] },
  { w:3, s:2, title:"Designing great levels", sa:["b5","b6"],
    walt:"We are learning to design levels that teach, test and then challenge the player.",
    wilf:["I can explain how difficulty should increase from level to level","I have drawn Levels 1 and 2 on the level grid","Each level lists its objective, enemies, hazards, items and what is new"],
    act:["Starter: what makes the first level of a game different from the last?","Learn: Teach → Test → Challenge, the difficulty curve, signposting the goal, safe spaces","Draw Level 1 on the grid: start, goal, walls, a few collectibles, maybe one enemy","Draw Level 2 and add ONE new idea (a new enemy, hazard, key or power-up)","Peer check: can a partner find the start and the goal on your map in five seconds?","Scratch Academy: Beginner lessons 5 and 6 (finish the Beginner level this week)"],
    hints:["Level 1 should be almost impossible to lose: it teaches the controls.","Introduce one new thing per level, so the player learns it before it gets hard.","Use collectibles like breadcrumbs: they guide the player towards the goal."] },
  { w:4, s:2, title:"Levels 3 to 5, game flow and code plan", sa:["i1","i2"],
    walt:"We are learning to plan how our game flows and which code events each level needs.",
    wilf:["I have designed at least five levels in full detail, with the last one as the final challenge","I have shown the flow of screens from title to win or game over","My code plan lists the 'When… then…' events my game needs","I have a test plan with at least six tests, including one for every level"],
    act:["Starter: put these in order: title screen, game over, Level 1, instructions, you win","Design Levels 3 and 4 (one new idea each) and Level 5, your final challenge (a boss, a maze with a key, or the hardest version of everything)","Write your game flow and your code plan as 'When… then…' rules","Write your test plan, check the stage checklist and submit Stage 2","Scratch Academy: Intermediate lessons 1 and 2"],
    hints:["Every rule in your code plan becomes an event: 'when I receive', 'if touching', 'on overlap', 'on button pressed'…","A 'When…' is something that happens; a 'then…' is what the game does about it.","Plan how you'll move from one level to the next: usually touching an exit, which adds 1 to a level variable."] },
  { w:5, s:3, title:"Build: player, movement and Level 1", sa:["i3","i4","a1"],
    walt:"We are learning to create sprites, controls and a first level in Scratch or MakeCode Arcade.",
    wilf:["My player sprite moves with the keys or controller","Level 1 is built (backdrop or tilemap) with walls or platforms","I have shared my project link and written my first diary entry"],
    act:["Start a new project and name it with your game title","Create your player (upload the sprite you drew in Stage 1) and make it move","Build Level 1: a backdrop in Scratch (walls in one colour, exit in yellow) or a tilemap in MakeCode","Platformer? Add gravity and jumping","Test, then fill in your diary and test log; save your share link","Scratch Academy: Movement and controls, Costumes and backdrops, Gravity (platformers)"],
    hints:["Scratch: use ONE colour for all walls and ONE colour for every exit, on every level. Then one collision check works everywhere.","MakeCode: name your tiles clearly (start, door, coin, lava): your code uses those names.","Test after every few blocks, not at the end."] },
  { w:6, s:3, title:"Build: enemies, collectibles, score and lives", sa:["i5","i6","i7","a6"],
    walt:"We are learning to use events, collisions and variables to create gameplay.",
    wilf:["Collectibles add to my score when touched","Enemies take a life and behave the way I designed","My game can be won or lost","My test log records what I tested and what I fixed"],
    act:["Starter: which characters and objects does your game need? (Player, Enemy, Coin, Exit…)","Add collectibles that add to the score and disappear","Add enemies or hazards that take a life, with a moment of safety after a hit","Add enemy behaviour: patrol, chase or shoot","Test every event; log at least two tests and any bugs","Scratch Academy: Collisions, Lives, Timers, Enemy AI"],
    hints:["A collectible must vanish (hide or destroy) or the score keeps rising.","If an enemy takes all your lives at once, move the player back or make them safe for a second.","Set lives ONCE at the start of the game, not at the start of each level."] },
  { w:7, s:3, title:"Build: Levels 2 to 5 and the level engine", sa:["a5","a2","a3","a4","a11"],
    walt:"We are learning to use a level variable, messages or functions, clones and lists to run a game of five or more levels.",
    wilf:["A level variable and a 'start level' message (or function) set up each level","Touching the goal takes the player to the next level","All five levels are playable from start to finish","Each level is harder in the ways I planned","I have added at least one power-up, key or special feature"],
    act:["Starter: what does a variable called level remember, and what happens when it reaches 6?","Build the level engine first with plain shapes for Levels 2 to 5 and test you can reach the win screen","Then build each level to match your Stage 2 designs","Add a power-up, key, timer or special mechanic","Test every level from start to finish; update your diary and test log","Scratch Academy: Multi-level engine, Clones, My Blocks, Lists, Power-ups and keys"],
    hints:["Build all five levels so they WORK before making any of them beautiful.","If you change your design, that's fine: write the change and the reason in your diary.","Use level-select keys (1–5) while testing so you don't replay every level each time."] },
  { w:8, s:3, title:"Polish and bug hunt", sa:["i8","a8","a9","a10","a12"],
    walt:"We are learning to improve the player experience and remove bugs through testing.",
    wilf:["My game has a title screen and instructions","There are sound effects and a win and a lose ending","I have tested every success criterion and fixed my bugs","I have submitted my project link, diary and test log"],
    act:["Starter: 'bug bingo': swap computers and find three bugs in a partner's game in five minutes","Add a title screen, instructions, sounds, animations and effects","Make sure the game can be finished (you win) and lost (game over)","Fix the bugs from your test log; re-test them","Remove cheat keys and test messages, share, tick your milestones and submit Stage 3","Scratch Academy: Sound, Game states, Debugging, Boss battles, Polish and sharing"],
    hints:["Polish ideas: a flash when hit, a sound for every collect, a 'Level 3!' title at the start of each level.","Re-test a bug after you fix it: write 'Fixed, re-tested ✓' in the log.","Share again after big changes and check your link in a private window."] },
  { w:9, s:4, title:"Playtest, improve and evaluate", sa:[],
    walt:"We are learning to evaluate our game using feedback from real players and our success criteria.",
    wilf:["At least two people have playtested my game and I recorded their feedback","I made improvements because of the feedback","I evaluated every success criterion with evidence","I reflected on what I learned and what I would do next"],
    act:["Starter: what makes feedback useful? (specific, kind, helpful)","Playtest: two classmates play your game without help while you watch quietly and take notes","Record their feedback, then make at least one improvement","Evaluate each success criterion: met, partly met or not met, with evidence","Reflect, add your final link and submit Stage 4"],
    hints:["Don't explain your game while they play: where they get stuck shows you what to improve.","Evidence = what happened in testing: 'Both testers finished Level 1 in under 2 minutes.'","Honest evaluation scores higher than saying everything is perfect."] },
  { w:10, s:4, opt:true, title:"Optional: Arcade showcase and extensions", sa:["a7"],
    walt:"We are learning to present our product and extend our programming skills.",
    wilf:["I can present my game and explain one technical feature","I have attempted at least one extension challenge"],
    act:["Arcade Day: set up your game, invite classmates to play and vote for awards (Most fun, Best art, Hardest boss)","Extension: a scrolling level, a boss phase two, a high-score list, a second player or a secret level","Present: show one piece of code you're proud of and explain how it works"],
    hints:["Extensions are in the Toolkit and the Advanced Scratch lessons.","Explain code with 'When… the game… because…'."] }
];

/* ---------- workbook fields for each stage ---------- */
const GENRES = ["Platformer","Top-down adventure","Maze / escape","Shoot 'em up (space shooter)","Endless runner","Collect-a-thon / arcade","Puzzle","Racing / dodging","Sports","Quiz / educational game","RPG-lite (quests and items)","Other (explain)"];
const PLATFORMS = ["Scratch","MakeCode Arcade"];
const MIN_LEVELS = 5, MAX_LEVELS = 8;
const LEARNER = ["Inquirer","Knowledgeable","Thinker","Communicator","Principled","Open-minded","Caring","Risk-taker","Balanced","Reflective"];
const BUTTONS = [["up","⬆ Up arrow"],["down","⬇ Down arrow"],["left","⬅ Left arrow"],["right","➡ Right arrow"],["a","Ⓐ A button / Space"],["b","Ⓑ B button / another key"]];
const MILESTONES = ["Project created and named with my game title","Player sprite drawn and moving with the keys or controller","Level 1 built (a backdrop in Scratch or a tilemap in MakeCode) with walls or platforms","Camera follows the player, or each level fits on one screen","Collectibles change the score","Enemies or hazards take a life (or end the game)","At least one enemy moves (patrol, chase or bounce)","A level variable changes the level (a message, My Block or function)","At least five levels are playable from start to finish","Each level adds something new and is harder than the one before","A power-up, key, timer or special feature works","Title screen and instructions","Sound effects and/or music","The game can be won (a win screen)","The game can be lost (a game over screen)","Every bug in my test log is fixed or explained"];
/* milestones that MUST be ticked (indexes in MILESTONES) */
const MUST = [1, 2, 4, 5, 7, 8, 13, 14];

const F = {
  s1: [
    { sec:"Research: play and analyse two games", crit:"A", note:"Research like a professional game designer: play real games, take notes as you play, then ask real players what they want.",
      how:["Choose two games: one in the genre you want to make and one in a different genre. Scratch: scratch.mit.edu → Explore → Games. MakeCode: arcade.makecode.com → gallery. A game you know well also works.","Play each one for at least 10 minutes. Keep this workbook open in another tab and write notes WHILE you play, not afterwards.","In the first two minutes, notice how the game teaches you the controls. Write it down: that is how your Level 1 should work.","Note the goal, the controls, the core loop, the feedback (score, sounds, effects) and the moment it starts getting harder.","Write one moment that was fun and one that was frustrating, and say WHY. 'It's fun' is not a reason; 'the speed goes up every 10 seconds so it feels exciting' is.","Finish each row with something specific you will borrow or do better."] },
    { id:"research", type:"rows", label:"Games I analysed", minRows:2, maxRows:3,
      cols:[{id:"game",label:"Game name (and link if you have one)",min:2},{id:"genre",label:"Genre",min:1},{id:"goal",label:"Goal: how do you win?",min:6},{id:"controls",label:"Controls",min:3},{id:"fun",label:"What makes it fun or frustrating, and why?",min:12},{id:"borrow",label:"What will I borrow or do better?",min:10}],
      hint:["Choose one game in the same genre as your idea and one in a different genre.","For 'fun', think: challenge, rewards, surprise, sounds, speed, story.","For 'borrow', be specific: 'the way coins show you which way to go', not 'the coins'."],
      ex:"Game: Pizza Run (MakeCode gallery) · Genre: endless runner · Goal: deliver as many pizzas as possible before you crash · Controls: up and down to change lanes, A to jump · Fun: it gets faster every 10 seconds so it feels exciting, but it's frustrating that you can't see cars coming from far away · Borrow: the speed-up every 10 seconds; I would add a warning arrow before a car appears." },
    { sec:"Research: ask your audience", crit:"A", note:"Real game studios ask players before they build. Ask three people who could play your game.",
      how:["Decide your target audience first (for example, Grade 5 to 7 students who like quick games).","Ask three people in that audience. Classmates, younger siblings or friends all count. Ask each person the four questions in the table.","Write their answers in their own words. Don't change what they said to suit your idea.","Look for patterns: what did two or more people say? That is your strongest evidence.","Then write your summary: three design decisions you will make BECAUSE of your research."] },
    { id:"survey", type:"rows", label:"Audience survey (3 people)", minRows:3, maxRows:6,
      cols:[{id:"who",label:"Who? (first name and age)",min:1},{id:"plays",label:"Games they enjoy, and why",min:6},{id:"want",label:"What would make them want to play my game?",min:6},{id:"quit",label:"What makes them quit a game?",min:4}],
      hint:["Use first names only, never surnames or personal details.","Ask 'why?' after every answer to get a useful reason.","If someone says 'I don't know', give them two choices: 'Do you prefer puzzles or action?'"],
      ex:"Who: Sara, 11 · Enjoys: Crossy Road, because each go is quick and she wants to beat her score · Want: bright colours and a funny character, and levels that are short · Quits: when a level is so hard she loses all her lives in the first minute." },
    { id:"researchSum", type:"area", label:"What did my research teach me? Name three design decisions I will make because of it.", min:35,
      hint:["Link each decision to evidence: 'Two of my three players quit hard first levels, so my Level 1 can't be lost.'","Use both the games you analysed AND your survey.","Number them 1, 2, 3."],
      ex:"1. Two out of three players said they quit when the first level is too hard, so Level 1 of Coral Quest has no enemies that can catch you. 2. Pizza Run's speed-up made it exciting, so each of my five levels is a little faster. 3. Sara and Omar both said they like short levels, so each level should take under two minutes." },
    { id:"ideas", type:"rows", label:"Brainstorm: three different game ideas", minRows:3, maxRows:3,
      cols:[{id:"idea",label:"Idea in one sentence",min:8}],
      hint:["Use the 🎲 Idea Generator for inspiration, then change it to make it yours.","Make the three ideas really different: different genres or settings.","Each idea: who you are + what you do + why."],
      ex:"1. A turtle swims through a polluted reef collecting rubbish before the timer runs out. 2. A robot escapes a factory maze by finding three keys. 3. A space chef shoots flying vegetables to make soup." },
    { id:"chosenWhy", type:"area", label:"Which idea did you choose, and why is it the best one to build?", min:30,
      hint:["Compare it with the other two: why is it better?","Think about your audience, how fun it is AND whether you can build five levels of it in four weeks.","Mention one thing from your research that inspired it."],
      ex:"I chose the turtle reef game because it has a clear goal (collect rubbish) and a clear challenge (the timer and the jellyfish). It suits Grade 5–7 players and teaches them about ocean pollution (SDG 14). It is also realistic to build: five one-screen levels with coins and enemies, like the maze game I analysed." },
    { sec:"Game Idea Proposal", crit:"B", note:"Write in full sentences. Someone who has never met you should be able to read this and picture your game.",
      how:["Choose your tool first. New to coding games? Choose Scratch and work through the Scratch Academy tab. Already confident? MakeCode Arcade is also fine.","Write your one-sentence pitch first: it keeps every other answer focused.","Fill in every box in full sentences. Use names, colours and numbers ('3 lives', '60 seconds', '5 levels').","Plan at least five levels: Level 1 teaches the controls, Levels 2 to 4 each add ONE new thing, Level 5 is the final challenge (a boss, a key hunt or the hardest version of everything).","Keep it buildable: each level can be one screen. Five small, finished levels beat ten unfinished ones.","Read your proposal to a partner. Ask them to describe your game back to you. Fix anything they got wrong."] },
    { id:"platform", type:"select", label:"Which tool will you build your game in?", options:PLATFORMS,
      hint:["Scratch: easiest to start, drag-and-drop, every lesson in the Scratch Academy tab teaches you a skill you need.","MakeCode Arcade: tilemaps and retro pixel art, uses the MakeCode toolkit.","Pick one and stay with it: switching tools in Week 6 loses your work."] },
    { id:"title", type:"text", label:"Game title", min:1, ph:"e.g. Coral Quest" },
    { id:"genre", type:"select", label:"Genre", options:GENRES },
    { id:"genreWhy", type:"area", label:"Why does this genre suit your idea?", min:15, hint:["What does the player do most of the time? Does that match the genre?","Platformers suit jumping and falling; top-down suits exploring and mazes; shooters suit fast reactions."], ex:"A top-down adventure suits Coral Quest because the turtle explores the reef in every direction, not just left and right." },
    { id:"pitch", type:"area", label:"One-sentence pitch (your 'elevator pitch')", min:10, rows:2, hint:["Formula: In [title], you are [hero] who must [goal] while avoiding [danger].","Make it exciting: use strong verbs."], ex:"In Coral Quest you are Tilly the turtle, racing against the tide to clean up your reef before the jellyfish take over." },
    { id:"audience", type:"area", label:"Target audience: who is it for, and why will they enjoy it?", min:15, hint:["Give an age range and what kind of player.","Explain how your choices (difficulty, theme, controls) suit them. Use your survey."], ex:"Players aged 9–13 who like quick, colourful games. The controls are just the arrow keys, Level 1 is easy, and the ocean theme is friendly." },
    { id:"story", type:"area", label:"Story and setting: where is it, who is the hero, why are they doing this?", min:35, hint:["Setting: where and when?","Problem: what has gone wrong?","Motivation: why does the hero care?"], ex:"The game is set on a coral reef near Dubai. A storm has washed rubbish into the sea and the fish are getting sick. Tilly the turtle is the only one fast enough to clean it up before the jellyfish swarm moves in. Each level is a different part of the reef: the shallows, the seagrass, the shipwreck, the deep trench and the jellyfish queen's cave." },
    { id:"hero", type:"area", label:"Player character: name, appearance and abilities", min:20, hint:["What does the hero look like (colours, size)?","What can they do: speed, jump, shoot, dash?","Any weakness?"], ex:"Tilly is a small green turtle with a blue shell. She swims at normal speed, can dash for one second with the space key, and has 3 lives." },
    { id:"controls", type:"controls", label:"Controls: what does each key or button do?", min:3, hint:["Scratch: arrow keys plus space (and any other key you choose). MakeCode: the D-pad plus A and B.","Keep controls simple: most great games use only 3–5 controls.","Write 'not used' for buttons you don't need."] },
    { id:"howWin", type:"area", label:"How do you WIN? (the goal of the whole game and of each level)", min:20, hint:["Is there a final goal (e.g. reach the treasure) and a goal per level (e.g. touch the door)?","Is there a score target?"], ex:"In each level you must collect all the rubbish, then swim to the exit gate. You win the game when you beat the jellyfish queen in Level 5." },
    { id:"howLose", type:"area", nums:true, label:"How do you LOSE?", min:15, hint:["Lives, health, a timer, falling, being caught?","What happens when you lose one life: restart the level or keep going?"], ex:"You have 3 lives. Touching a jellyfish loses a life and sends you back to the start of the level. If the tide timer runs out, it's game over." },
    { id:"scoring", type:"area", label:"Scoring and feedback: how does the player know they are doing well?", min:15, hint:["What gives points? How many?","Sounds, effects, messages?"], ex:"Each piece of rubbish is +1 point with a 'ba-ding' sound. Finishing a level with time left gives +5 bonus points. The screen flashes when you are stung." },
    { id:"loop", type:"area", label:"Core loop: what does the player do over and over?", min:15, hint:["Write it as a cycle: do this → then this → then this → repeat.","The loop is the heart of your game: is it fun to repeat?"], ex:"Explore → spot rubbish → dodge jellyfish → collect → find the gate → next, harder level." },
    { id:"enemies", type:"area", nums:true, label:"Enemies and obstacles: what are they and how do they behave?", min:20, hint:["For each: name, look, how it moves (still, patrols, chases, shoots) and what it does to the player.","Make enemies different from each other, so later levels feel new."], ex:"Jellyfish drift up and down slowly (patrol). Crabs chase you when you get close. Sea urchins don't move but sting if you touch them. The jellyfish queen in Level 5 fires stingers." },
    { id:"items", type:"area", label:"Collectibles and power-ups", min:15, hint:["What can be collected and what does it do?","Power-ups should be rare and exciting."], ex:"Rubbish (+1 point). Sea grass gives a speed boost for 5 seconds. A golden shell gives an extra life (only one per level). A key opens the gate in Level 4." },
    { id:"levelCount", type:"select", label:"How many levels will you build? (at least 5)", options:["5","6","7","8"] },
    { id:"levelsPlan", type:"area", nums:true, label:"Level overview: name every level and explain how the levels get harder", min:50, hint:["Give each level a name and one sentence: what is NEW in it?","Explain the difficulty curve: more enemies? faster? less time? new mechanics?","Your last level should be the final challenge."], ex:"Level 1 Shallows: wide open, 2 slow jellyfish, lots of time. Level 2 Seagrass: crabs that chase you appear. Level 3 Shipwreck: narrow corridors and less time. Level 4 Trench: dark, fast jellyfish and a key to find before the gate opens. Level 5 Queen's Cave: the jellyfish queen boss fires stingers; hit her five times to win." },
    { id:"sound", type:"area", label:"Look, sound and music", min:12, hint:["Colour scheme, backgrounds, music mood.","Which sound plays for collect, hit, win, lose?"], ex:"Blue and green colours for the reef, dark purple in the trench. Calm music in Level 1, faster music in Levels 4 and 5. Sounds: ba-ding (collect), zap (hit), power-up (speed boost)." },
    { id:"sdg", type:"area", label:"Optional: does your game connect to a real-world issue or a UN SDG?", min:0, opt:true, hint:["E.g. SDG 13 Climate action, SDG 14 Life below water, SDG 15 Life on land, SDG 4 Quality education.","This is optional, but it makes a game meaningful."], ex:"SDG 14 Life below water: the player learns that rubbish harms sea life." },
    { id:"ethics", type:"checks", label:"Originality and responsibility", options:["My characters and story are my own (no copied characters such as Mario or Sonic)","My game is suitable for Grade 7 players (no gore or unkind content)","I will credit any gallery or Scratch images, sounds or code I reuse or remix","My game is small enough to build five levels in four weeks"], minChecks:4 },
    { sec:"Sketch your main character", crit:"B", note:"Draw your hero on a 16 × 16 pixel grid. You can download it for Scratch or copy it straight into MakeCode later.",
      how:["Start with the outline in a dark colour, then fill it in.","Make the hero stand out from your backgrounds: a bright colour on a dark level, or the other way round.","Give it a clear face or front so players know which way it is facing.","Scratch: press 'Download PNG for Scratch', then in Scratch: Choose a Sprite → Upload Sprite. MakeCode: press 'Copy for MakeCode'."] },
    { id:"sprite", type:"pixel", label:"Main character sprite (16 × 16)", minPix:20 },
    { id:"sprite2", type:"pixel", label:"Optional: an enemy or collectible sprite", minPix:0, opt:true },
    { sec:"Success criteria", crit:"B", note:"Your success criteria are how you will judge your finished game in Week 9. Each one must be something you can TEST.",
      how:["Write at least five criteria and cover different areas: levels, controls, winning and losing, look and sound, audience.","Use numbers: '5 levels', 'under 2 minutes', '2 out of 3 testers'.","For each one, say exactly how you will test it (who plays, what you watch for, what you count).","Read each criterion and ask: 'Could someone else check this and get the same answer?' If not, rewrite it."] },
    { id:"criteria", type:"rows", label:"Success criteria (at least 5)", minRows:5, maxRows:10,
      cols:[{id:"c",label:"My game will…",min:5,nums:true},{id:"t",label:"How I will test it",min:5}],
      hint:["Cover different areas: gameplay, levels, controls, look and sound, audience.","Use numbers when you can: '5 levels', 'under 2 minutes', '2 out of 3 testers'.","Avoid 'my game will be fun': instead 'testers rate it 4/5 or more for fun'."],
      ex:"My game will have 5 levels that get harder → play each level and count the enemies and the time limit. · Players will understand the controls without help → watch 2 classmates play and see if they ask how to move." }
  ],
  s2: [
    { sec:"Design every level", crit:"B", note:"Use the grid to draw each level, then explain it in detail. Your number of levels comes from your Stage 1 plan (at least 5).",
      how:["Choose a map size. In Scratch one screen is 16 × 12 squares (each square 30 pixels). In MakeCode each square is one 16 × 16 tile.","Press 'Add walls round the edge', then place the 🙂 start and the 🚪 goal FIRST.","Draw the route from start to goal. Then add walls and platforms that make the route interesting.","Add enemies and hazards ALONG the route, and collectibles as breadcrumbs that lead to the goal.","Write the description as if you are playing it: 'You start bottom-left, jump over the lava…'","Before moving on, compare with the last level: what ONE new thing is in this level, and why is it harder but still fair?","Level 1 teaches the controls and should be almost impossible to lose. Your last level is the final challenge."] },
    { id:"levels", type:"levels", label:"Levels" },
    { sec:"Game flow", crit:"B", note:"Show every screen the player sees, in order, and what moves them on.",
      how:["List every screen: title, instructions, every level, between-level messages, win, game over.","Between each pair, write what moves the player on: a key press, touching the exit, lives reaching 0, the timer ending.","Include what happens when a life is lost (back to the level start?) and how the player plays again."] },
    { id:"flow", type:"area", label:"Game flow (title → … → win / game over)", min:30, rows:4, hint:["List every screen with an arrow and what triggers the change.","Include what happens when you lose a life and when you lose all lives."], ex:"Title screen 'Coral Quest' (press space) → instructions → Level 1 Shallows → touch gate → 'Level 2!' → Level 2 Seagrass → touch gate → Level 3 Shipwreck → touch gate → Level 4 Trench (find key, then gate) → Level 5 Queen's Cave (hit the queen 5 times) → 'You saved the reef!' WIN. Lose a life → back to the level start. 0 lives or timer ends → GAME OVER (press R to play again)." },
    { sec:"Code plan: 'When… then…' rules", crit:"B", note:"Every rule becomes an event in your code. Plan at least 8 rules for your whole game.",
      how:["Start with 'When the game starts…', then the controls, then every collision (coin, enemy, hazard, exit).","Add the level rules: 'When the player touches the exit, then add 1 to level and start the next level', and 'When level is more than 5, then show the win screen'.","Add the losing rules: lives reaching 0, timer ending.","In the third column, name the real blocks. Use the Toolkit and Scratch Academy tabs to find them."] },
    { id:"codeplan", type:"rows", label:"Code plan", minRows:8, maxRows:20,
      cols:[{id:"when",label:"When… (event)",min:3},{id:"then",label:"…then the game… (what happens)",min:4},{id:"blocks",label:"Blocks I think I'll use",min:1,opt:true}],
      hint:["Start with: When the game starts… then…","Each collision is a rule: When the player touches a coin… then…","Use the Toolkit and Scratch Academy tabs to find the right block names."],
      ex:"When the game starts → show title, set lives to 3, set level to 1 → set [lives] to 3, broadcast start level · When player touches Rubbish → +1 score, hide rubbish, play ba-ding → wait until touching Player, change score by 1 · When player touches the yellow gate → level +1, start next level → touching color, change level by 1, broadcast start level · When level > 5 → show win screen → if level > 5, switch backdrop to You Win" },
    { sec:"Test plan", crit:"B", note:"Plan how you'll prove your game works before you build it.",
      how:["Write at least one test for every level, plus a test for winning and a test for losing.","Include normal tests (collect a coin), boundary tests (exactly 0 lives, the last second of the timer) and one 'try to break it' test.","Make expected results exact: 'score goes from 0 to 1 and the coin disappears', not 'it works'."] },
    { id:"testplan", type:"rows", label:"Test plan (at least 6 tests)", minRows:6, maxRows:16,
      cols:[{id:"test",label:"What I will test",min:3},{id:"how",label:"How I will test it",min:4},{id:"exp",label:"What should happen (expected result)",min:4}],
      hint:["Test each rule in your code plan, and every level.","Include a test for winning and a test for losing.","Expected results must be specific: 'score goes up by 1'."],
      ex:"Collecting rubbish · touch one piece of rubbish · score goes from 0 to 1 and the rubbish disappears." }
  ],
  s3: [
    { sec:"Your game project", crit:"C", note:"Paste the link to your game here. Share again after big changes.",
      how:["Scratch: click Share (top of the editor), fill in Instructions and Notes and Credits, then copy the address from the address bar. It looks like https://scratch.mit.edu/projects/123456789.","MakeCode Arcade: press Share (top left) → Share Project → copy the link (https://makecode.com/_xxxxx).","No Scratch account? File → Save to your computer, upload the .sb3 file to your OneDrive, choose Share → Copy link, and paste that.","Open your link in a private window to check it works for someone else."] },
    { id:"link", type:"link", label:"Game share link (Scratch, MakeCode Arcade or OneDrive)" },
    { id:"milestones", type:"checks", label:"Build milestones (tick each one that WORKS in your game)", options:MILESTONES, minChecks:12, must:MUST,
      how:["Build in this order: player and movement → Level 1 → collectibles and score → enemies and lives → the level engine with all five levels as simple shapes → the win and game over screens → details and polish.","Only tick a milestone when it works every time you test it.","The milestones marked ★ must be ticked before you can submit."] },
    { sec:"Development diary", crit:"C", note:"One entry for every lesson you build (at least 4). Be specific: name the blocks you used and the problems you solved.",
      how:["Write your entry in the last 5 minutes of every build lesson, while you remember.","Name real blocks: 'broadcast [start level]', 'touching color', 'change [score] by 1'.","Always write one problem and how you solved it (or what you'll try next).","If you changed your plan, say what and why."] },
    { id:"diary", type:"rows", label:"Diary entries", minRows:4, maxRows:16,
      cols:[{id:"date",label:"Date / lesson",min:1},{id:"built",label:"What I built today",min:12},{id:"blocks",label:"Blocks or code I used",min:3},{id:"problem",label:"Problem I had and how I solved it",min:8},{id:"next",label:"Next step",min:3}],
      hint:["Name real blocks: Scratch 'when I receive [start level]', 'touching color', 'change [score] by 1'; MakeCode 'on sprite overlaps', 'set tilemap to'.","If you changed your plan, say what and why: that counts for Criterion C.","'Next step' helps you start quickly next lesson."],
      ex:"Week 6 · Made the rubbish collectible and the score · wait until touching Player, change score by 1, hide · The score went up by 20 at once because the rubbish didn't hide: I added 'hide' straight after the score block · Make the jellyfish patrol up and down." },
    { sec:"Test log", crit:"C", note:"Test after every change. Record failures as well as passes: fixing bugs is what real developers do.",
      how:["Use your Stage 2 test plan as your list. Add new tests as you build new things.","Do the test, then write what ACTUALLY happened, even if it failed.","When it fails: write the fix, test again and choose 'Fixed, re-tested ✓'.","Test every level at least once from start to finish."] },
    { id:"testlog", type:"rows", label:"Test log (at least 8 tests)", minRows:8, maxRows:30,
      cols:[{id:"test",label:"What I tested",min:2},{id:"exp",label:"Expected result",min:3},{id:"act",label:"Actual result",min:2},{id:"pf",label:"Pass / Fail",sel:["Pass","Fail","Fixed, re-tested ✓"]},{id:"fix",label:"Fix (if it failed)",min:0,opt:true}],
      hint:["Use your Stage 2 test plan as a starting point.","When a test fails, write what you changed, then re-test and mark it 'Fixed, re-tested ✓'.","Ask a partner to test too: they find bugs you don't."] },
    { id:"bigbug", type:"area", label:"The hardest bug or problem I solved, and how", min:30, hint:["What went wrong? What did you try first? What finally worked?","What would you do differently next time?"], ex:"My player kept getting stuck inside walls when Level 2 started. I found out the player moved to its start before the new backdrop had loaded. I used 'broadcast and wait' so the backdrop changes first, and it worked every time." },
    { id:"changes", type:"area", label:"Changes from my plan, and why", min:20, hint:["Compare your game with your Stage 1 and 2 plans.","Good reasons: playtesting, time, a better idea, a technical limit."], ex:"I removed the crabs from Level 3 because they made the corridors impossible. I replaced them with sea urchins that don't move, which matched my plan for 'harder but fair'." }
  ],
  s4: [
    { sec:"Playtesting", crit:"D", note:"At least two people play your game. Watch quietly, then ask them the questions below.",
      how:["Give the tester your game and say only: 'Play it as if you found it online.' Don't explain anything.","Watch quietly and take notes: where did they get stuck? What did they say out loud? Which level did they reach?","Afterwards ask: What was fun? Where did you get stuck? What would you change? Rate it out of 5.","Write their exact words where you can."] },
    { id:"peers", type:"rows", label:"Playtester feedback (at least 2 testers)", minRows:2, maxRows:5,
      cols:[{id:"who",label:"Tester's first name",min:1},{id:"liked",label:"What they enjoyed",min:6},{id:"confused",label:"What confused or annoyed them",min:4},{id:"bugs",label:"Bugs they found",min:1,fillOK:true},{id:"rate",label:"Fun rating",sel:["5 ★★★★★","4 ★★★★","3 ★★★","2 ★★","1 ★"]}],
      hint:["Ask: what was fun? where did you get stuck? what would you change?","Write their exact words when you can.","'None' is fine for bugs if they really found none."] },
    { id:"improve", type:"area", label:"Improvements I made because of the feedback", min:30, hint:["Name the feedback, then what you changed, then whether it worked.","At least one improvement must be done, not just planned."], ex:"Both testers said Level 4 was too dark to see the jellyfish, so I changed the background to dark blue and gave the jellyfish a bright pink outline. When Sara replayed it she could see them easily." },
    { sec:"Evaluate against your success criteria", crit:"D", note:"Your criteria come from Stage 1. Be honest and give evidence from testing.",
      how:["For each criterion choose Met, Partly met or Not met.","Give evidence: who tested, what happened, numbers ('2 of 2 testers finished Level 1 in under a minute').","For Partly met or Not met, say why and what you would change."] },
    { id:"evaluation", type:"criteria", label:"Success criteria evaluation" },
    { sec:"Reflection", crit:"D", note:"Think like a game developer looking back on a project.",
      how:["Be specific: name the feature, the bug, the block, the level.","Link your next steps to feedback or to a criterion you didn't fully meet.","Choose the learner profile attribute you really showed and give one moment as proof."] },
    { id:"nextVersion", type:"area", label:"If I had two more weeks, I would…", min:20, hint:["Be specific: what feature, what fix, why?","Link it to feedback or a criterion you didn't fully meet."], ex:"I would add a second phase to the jellyfish queen with a health bar, because one tester said the ending felt too easy." },
    { id:"impact", type:"area", label:"How well does my game suit its target audience?", min:20, hint:["Use your testers' ratings and comments as evidence.","What would make it better for that audience?"], ex:"My audience was players aged 9–13. Both testers rated it 4/5 and understood the controls straight away, so the controls suit them. Level 5 might be too hard for younger players, so I could add an 'easy mode' with more time." },
    { id:"learner", type:"select", label:"IB learner profile attribute I showed most", options:LEARNER },
    { id:"reflect", type:"area", label:"What did I learn about programming and game design, and how did I show that attribute?", min:35, hint:["Name one programming idea you now understand: events, broadcasts, variables, My Blocks or functions, loops, clones, lists.","Give an example of when you showed the learner profile attribute."], ex:"I learned how events work: the game is not one long list of steps, it reacts to things like touching and key presses. I was a risk-taker when I built a level engine with a level variable and broadcasts for the first time, even though it broke my game twice before it worked." },
    { id:"howToPlay", type:"area", label:"How to play (for players at Arcade Day)", min:20, rows:3, hint:["Short and clear: goal, controls, one tip."], ex:"Help Tilly clean the reef! Arrow keys to swim, space to dash. Collect all the rubbish, then reach the gate before the tide timer ends. Tip: sea grass makes you faster." },
    { id:"finalLink", type:"link", label:"Final game share link" }
  ]
};
const LEVEL_FIELDS = [
  { id:"name", type:"text", label:"Level name", min:1, ph:"e.g. The Shipwreck" },
  { id:"objective", type:"area", label:"Objective: what must the player do to finish this level?", min:12, rows:2 },
  { id:"newThing", type:"area", label:"What is NEW in this level? (a new enemy, hazard, mechanic or skill)", min:8, rows:2 },
  { id:"map", type:"map", label:"Level map" },
  { id:"layout", type:"area", label:"Describe the layout: the route from start to goal, safe areas and tricky parts", min:35, rows:3 },
  { id:"enemies", type:"area", nums:true, label:"Enemies and hazards: which ones, how many, how they behave", min:15, rows:2 },
  { id:"items", type:"area", label:"Collectibles and power-ups: where and what they do", min:10, rows:2 },
  { id:"loseHere", type:"area", label:"How can the player lose a life or fail in this level?", min:8, rows:2 },
  { id:"difficulty", type:"select", label:"Difficulty (1 = very easy, 5 = very hard)", options:["1","2","3","4","5"] },
  { id:"harder", type:"area", nums:true, label:"Why is this level harder than the last one? (Level 1: how does it teach the controls?)", min:15, rows:2 },
  { id:"time", type:"select", label:"Time to finish (estimate)", options:["Under 1 minute","1–2 minutes","2–3 minutes","3–5 minutes","Over 5 minutes"] },
  { id:"mood", type:"area", label:"Look and sound: background, colours, music", min:6, rows:2 }
];
const LEVEL_HINTS = {
  objective:["Usually: reach the door, collect everything, survive the timer or defeat the boss.","Can there be more than one condition? e.g. find the key THEN reach the door."],
  newThing:["One new idea per level keeps it fresh: crabs that chase, moving platforms, a key, a time limit.","Level 1: the new thing is the controls themselves. Your last level: the final challenge."],
  layout:["Imagine you are playing: 'You start bottom-left, go right past the first coins, jump over the lava…'","Where is a safe place to stop? Where is the hardest moment?","Use collectibles to guide the player to the goal."],
  enemies:["Say how many and how they move: 'three jellyfish patrolling up and down'.","Hazards are things that hurt but don't move (lava, spikes)."],
  harder:["More enemies, faster enemies, less time, longer route, smaller platforms, a new mechanic.","Make it fair: harder, but the player should still feel 'I can do it'."]
};
const LEVEL_EX = "Level 3 The Shipwreck · Objective: collect all 8 pieces of rubbish, then reach the gate in the captain's cabin · New: narrow corridors and a shorter timer (45 seconds) · Layout: you start at the ship's front (left). A long corridor with rubbish leads to the hold, where two jellyfish patrol. The cabin is at the top right behind a narrow gap. The safe spot is the empty room in the middle · Harder: corridors are narrow so it's harder to dodge, there are 2 crabs plus 3 jellyfish (Level 2 had 1 crab and 2 jellyfish) and 15 seconds less time.";

/* ---------- MakeCode Arcade toolkit (real block names + JavaScript) ---------- */
const TOOLKIT = [
  { t:"Make your player", tags:["all"], where:"Sprites → set mySprite to sprite [ ] of kind Player", why:"Every game needs a hero. Click the grey box to draw it (or paste the image from your Stage 1 sprite).",
    code:["let hero = sprites.create(img`", "    . . . . 7 7 7 7 . . . .", "    . . . 7 7 7 7 7 7 . . .", "    . . 7 7 f 7 7 f 7 7 . .", "    . . 7 7 7 7 7 7 7 7 . .", "    . . . 7 7 7 7 7 7 . . .", "    . . . . 7 . . 7 . . . .", "`, SpriteKind.Player)"],
    bug:"Nothing shows? Check you dragged the block into 'on start'." },
  { t:"Move with the arrow keys", tags:["top-down","maze","shooter","all"], where:"Controller → move mySprite with buttons vx 100 vy 100", why:"Lets the player steer the hero. Bigger numbers = faster. For a platformer set vy to 0 (gravity does up and down).",
    code:["controller.moveSprite(hero, 100, 100)","hero.setStayInScreen(true)  // only if your game fits on one screen"], bug:"Hero too fast to control? Try 60–80." },
  { t:"Camera follows the player", tags:["platformer","top-down","maze"], where:"Scene → camera follow sprite mySprite", why:"For levels bigger than the screen (160 × 120 pixels).",
    code:["scene.cameraFollowSprite(hero)"], bug:"The screen jumps? Put this once in 'on start', not in a forever loop." },
  { t:"Build a level with a tilemap", tags:["platformer","top-down","maze","all"], where:"Scene → set tilemap to [ ]  (click the grey square to open the tilemap editor)", why:"Draw your Stage 2 map with tiles. Use the wall tool (the brick button) to mark walls the player can't walk through. Give special tiles clear names: start, door, coin, lava.",
    code:["tiles.setCurrentTilemap(tilemap`level1`)","tiles.placeOnRandomTile(hero, assets.tile`start`)"], bug:"Player inside a wall? Place the player AFTER setting the tilemap." },
  { t:"Platformer gravity and jump", tags:["platformer"], where:"Sprites → set mySprite ay to 350 · Controller → on A button pressed · Sprites → is mySprite hitting wall bottom", why:"Gravity (ay) pulls the hero down. Jump only when standing on the ground, so there's no flying.",
    code:["controller.moveSprite(hero, 90, 0)","hero.ay = 350","controller.A.onEvent(ControllerButtonEvent.Pressed, function () {","    if (hero.isHittingTile(CollisionDirection.Bottom)) {","        hero.vy = -180","    }","})"], bug:"Can't reach a platform? Make vy more negative (-200) or the platform lower." },
  { t:"Your own Sprite Kinds", tags:["all"], where:"Sprites → kind dropdown → Add a new kind…", why:"Kinds tell overlaps apart: Player, Enemy, Food, Projectile… Add your own like Coin, Key or PowerUp.",
    code:["namespace SpriteKind {","    export const Coin = SpriteKind.create()","    export const PowerUp = SpriteKind.create()","}"], bug:"Overlap never happens? The sprite was created with a different kind." },
  { t:"Collect coins (overlaps)", tags:["all"], where:"Sprites → on sprite of kind Player overlaps otherSprite of kind Coin · Info → change score by 1 · Sprites → destroy", why:"The basic reward. Always destroy the coin or the score keeps rising.",
    code:["sprites.onOverlap(SpriteKind.Player, SpriteKind.Coin, function (sprite, otherSprite) {","    info.changeScoreBy(1)","    sprites.destroy(otherSprite)","    music.play(music.melodyPlayable(music.baDing), music.PlaybackMode.InBackground)","})"], bug:"Score goes up by lots? You forgot 'destroy otherSprite'." },
  { t:"Turn tiles into sprites", tags:["platformer","top-down","maze"], where:"Loops → for element value of array · Scene → array of all [tile] locations · Scene → place mySprite on top of value · Scene → set [tile] at location", why:"Draw coins or enemies on your tilemap, then swap each tile for a real sprite.",
    code:["for (let spot of tiles.getTilesByType(assets.tile`coinTile`)) {","    let coin = sprites.create(img`","        . 5 5 .","        5 5 5 5","        . 5 5 .","    `, SpriteKind.Coin)","    tiles.placeOnTile(coin, spot)","    tiles.setTileAt(spot, assets.tile`transparency16`)","}"], bug:"Run this AFTER setting the tilemap, once per level." },
  { t:"Enemies that chase", tags:["top-down","maze","shooter"], where:"Sprites → set myEnemy follow mySprite with speed 30", why:"Simple chasing behaviour. Slow speeds feel fair; fast speeds feel scary.",
    code:["let ghost = sprites.create(img`", "    . 1 1 .", "    1 f 1 f", "    1 1 1 1", "`, SpriteKind.Enemy)","tiles.placeOnRandomTile(ghost, assets.tile`enemyTile`)","ghost.follow(hero, 30)"], bug:"Enemy walks through walls? follow ignores walls in some cases: keep speed low or use patrol instead." },
  { t:"Enemies that patrol (bounce)", tags:["platformer","top-down","maze"], where:"Sprites → set mySprite vx to 40 · Sprites → set mySprite bounce on wall ON", why:"The enemy moves until it hits a wall, then turns round.",
    code:["bat.vx = 40","bat.setBounceOnWall(true)"], bug:"No walls to bounce off? Draw walls with the wall tool in the tilemap editor." },
  { t:"Lose a life when hit", tags:["all"], where:"Sprites → on sprite of kind Player overlaps otherSprite of kind Enemy · Info → change life by -1", why:"Takes a life, destroys the enemy and shakes the screen so the player notices.",
    code:["info.setLife(3)","sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {","    info.changeLifeBy(-1)","    sprites.destroy(otherSprite, effects.disintegrate, 200)","    scene.cameraShake(4, 300)","})"], bug:"All lives lost at once? The enemy stayed on top of you: destroy it or move the player back to the start." },
  { t:"Hazard tiles (lava, spikes)", tags:["platformer","top-down","maze"], where:"Scene → on sprite of kind Player overlaps [tile] at location", why:"Tiles that hurt. Send the player back to the start of the level.",
    code:["scene.onOverlapTile(SpriteKind.Player, assets.tile`lava`, function (sprite, location) {","    info.changeLifeBy(-1)","    tiles.placeOnRandomTile(sprite, assets.tile`start`)","})"], bug:"Use a tile that is NOT a wall, or the player can never touch it." },
  { t:"Countdown timer", tags:["all"], where:"Info → start countdown 60 (s) · Info → on countdown end", why:"Adds pressure. Restart the countdown at the start of each level.",
    code:["info.startCountdown(60)","info.onCountdownEnd(function () {","    game.gameOver(false)","})"], bug:"Without 'on countdown end' the game ends with a normal game over." },
  { t:"Shoot projectiles", tags:["shooter","top-down"], where:"Controller → on A button pressed · Sprites → set projectile to projectile [ ] from mySprite with vx 150 vy 0", why:"For shooters. Then add an overlap: Projectile overlaps Enemy → destroy both, +1 score.",
    code:["controller.A.onEvent(ControllerButtonEvent.Pressed, function () {","    let bolt = sprites.createProjectileFromSprite(img`","        5 5 5 5","    `, hero, 150, 0)","})","sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {","    sprites.destroy(sprite)","    sprites.destroy(otherSprite, effects.fire, 200)","    info.changeScoreBy(1)","})"], bug:"Shooting the wrong way? Use vx -150 for left." },
  { t:"Spawn things over time", tags:["shooter","runner","all"], where:"Game → on game update every 1500 ms · Math → pick random 10 to 150", why:"Endless runners and shooters create new enemies all the time. Auto destroy removes them when they leave the screen.",
    code:["game.onUpdateInterval(1500, function () {","    let rock = sprites.create(img`","        b b b","        b c b","        b b b","    `, SpriteKind.Enemy)","    rock.setPosition(randint(10, 150), 0)","    rock.vy = 50","    rock.setFlag(SpriteFlag.AutoDestroy, true)","})"], bug:"Game slows down? You forgot AutoDestroy, so thousands of sprites pile up." },
  { t:"Go to the next level (5 levels)", tags:["platformer","top-down","maze","all"], where:"Variables → make a variable 'level' · Functions → make a function 'startLevel' · Logic → if / else if · Scene → on sprite of kind Player overlaps [door] at location", why:"The key to a game of five or more levels. One variable remembers the level; one function loads it. After the last level you win.",
    code:["let level = 1","function startLevel () {","    sprites.destroyAllSpritesOfKind(SpriteKind.Enemy)","    sprites.destroyAllSpritesOfKind(SpriteKind.Coin)","    if (level == 1) {","        tiles.setCurrentTilemap(tilemap`level1`)","    } else if (level == 2) {","        tiles.setCurrentTilemap(tilemap`level2`)","    } else if (level == 3) {","        tiles.setCurrentTilemap(tilemap`level3`)","    } else if (level == 4) {","        tiles.setCurrentTilemap(tilemap`level4`)","    } else if (level == 5) {","        tiles.setCurrentTilemap(tilemap`level5`)","    } else {","        game.gameOver(true)","        return","    }","    tiles.placeOnRandomTile(hero, assets.tile`start`)","    game.splash(\"Level \" + level)","}","scene.onOverlapTile(SpriteKind.Player, assets.tile`door`, function (sprite, location) {","    level += 1","    startLevel()","})","startLevel()"], bug:"Skipping levels? The player is still on the door: placing them on the start tile fixes it." },
  { t:"Win and lose", tags:["all"], where:"Game → game over WIN / LOSE · Game → use effect confetti", why:"Every game needs an ending. Win when the last level is done; lose when lives or time run out (lives at zero ends the game by itself).",
    code:["game.setGameOverEffect(true, effects.confetti)","game.gameOver(true)   // you win","game.gameOver(false)  // you lose"], bug:"Older blocks may say 'game over' with a WIN switch: it's the same block." },
  { t:"Title screen and instructions", tags:["all"], where:"Game → splash \" \" · Game → show long text \" \" bottom", why:"First impressions! Put these at the top of 'on start'.",
    code:["scene.setBackgroundColor(9)","game.splash(\"Coral Quest\", \"Press A to start\")","game.showLongText(\"Collect all the rubbish, then reach the gate. Arrow keys to swim, A to dash.\", DialogLayout.Bottom)"], bug:"Text too long? Keep each message under about 80 characters." },
  { t:"Sound effects and music", tags:["all"], where:"Music → play sound [ba ding] in background · Music → play melody … looping", why:"Sound is feedback: every important event should have one.",
    code:["music.play(music.melodyPlayable(music.powerUp), music.PlaybackMode.InBackground)","music.play(music.stringPlayable(\"C E G E C E G C5 \", 140), music.PlaybackMode.LoopingInBackground)"], bug:"Use 'until done' only when you want the game to wait for the sound." },
  { t:"Animate your hero", tags:["all"], where:"Animation → animate mySprite frames [ ] interval 150 loop ON", why:"Two or three frames of walking make the game feel alive.",
    code:["animation.runImageAnimation(hero, assets.animation`heroWalk`, 150, true)"], bug:"Draw the frames in the animation editor (click the frames box)." },
  { t:"Power-up (speed boost)", tags:["all"], where:"Sprites → on overlap (Player, PowerUp) · Controller → move mySprite · Loops → pause 5000 ms", why:"A rare reward that changes how you play for a few seconds.",
    code:["sprites.onOverlap(SpriteKind.Player, SpriteKind.PowerUp, function (sprite, otherSprite) {","    sprites.destroy(otherSprite)","    controller.moveSprite(sprite, 160, 160)","    sprite.startEffect(effects.trail, 5000)","    pause(5000)","    controller.moveSprite(sprite, 100, 100)","})"], bug:"'pause' only pauses this event, not the whole game." },
  { t:"Keys and locked doors", tags:["top-down","maze","platformer"], where:"Variables → set hasKey to true · Logic → if hasKey then · Scene → set wall OFF at location", why:"The player must find the key before the exit opens.",
    code:["let hasKey = false","sprites.onOverlap(SpriteKind.Player, SpriteKind.Key, function (sprite, otherSprite) {","    hasKey = true","    sprites.destroy(otherSprite)","    hero.sayText(\"Got the key!\", 1000)","})","scene.onOverlapTile(SpriteKind.Player, assets.tile`door`, function (sprite, location) {","    if (hasKey) {","        level += 1","        hasKey = false","        startLevel()","    } else {","        hero.sayText(\"Locked!\", 800)","    }","})"], bug:"Reset hasKey to false when a new level starts." },
  { t:"Boss with a health bar (extension)", tags:["extension"], where:"Extensions (gear ⚙ → Extensions) → search 'status bars' · Status Bars → create status bar", why:"For a final boss: shots lower its health; at zero it's defeated.",
    code:["let boss = sprites.create(img`", "    a a a a", "    a f a f", "    a a a a", "`, SpriteKind.Enemy)","let hp = statusbars.create(20, 4, StatusBarKind.Health)","hp.attachToSprite(boss)","hp.max = 10","hp.value = 10","statusbars.onZero(StatusBarKind.Health, function (status) {","    sprites.destroy(status.spriteAttachedTo(), effects.fire, 500)","    game.gameOver(true)","})"], bug:"Lower hp.value by 1 in your Projectile-overlaps-Enemy event when the enemy is the boss." },
  { t:"Debugging like a developer", tags:["all"], where:"Any block → right-click → Disable Block · ▶ simulator · 🐢 slow-mo (debug) button", why:"Find bugs faster.",
    code:["// 1. Say what you EXPECT, then test ONE change at a time","// 2. Use hero.sayText(\"here!\") to check if an event runs","// 3. Disable a block (right-click) to see if it causes the bug","// 4. Check sprite kinds, tile names and the order of blocks in 'on start'"], bug:"Most bugs are in the ORDER of blocks: check what runs first." }
];
const TOOL_TAGS = [["all","Everything"],["platformer","Platformer"],["top-down","Top-down / adventure"],["maze","Maze"],["shooter","Shooter"],["runner","Runner"],["extension","Extensions"]];

/* ---------- idea generator ---------- */
const IDEA = {
  hero:["a turtle","a robot chef","a lost astronaut","a ninja cat","a desert falcon","a tiny dragon","a delivery drone","a coding wizard","a skateboarding penguin","a camel explorer","a recycling bot","a firefly"],
  goal:["collect lost treasures","escape a crumbling maze","rescue trapped friends","clean up pollution","deliver parcels before the timer ends","find three secret keys","grow a garden","defend a sandcastle","fix a broken spaceship","win a race through the city"],
  place:["a coral reef","a haunted library","an abandoned space station","the Dubai skyline at night","a giant kitchen","a volcano","a frozen island","inside a computer","a jungle temple","a desert oasis"],
  twist:["gravity flips every 10 seconds","the lights go out in every second level","enemies get faster each time you score","you can only jump twice","coins move away from you","the map shrinks over time","you control two characters at once","every power-up has a side effect","you leave a trail that becomes a wall","the timer is your health"]
};
const pick = a => a[Math.floor(Math.random() * a.length)];
function idea(){ return "You are " + pick(IDEA.hero) + " who must " + pick(IDEA.goal) + " in " + pick(IDEA.place) + ", but " + pick(IDEA.twist) + "."; }

/* ---------- MYP assessment guide (student-friendly) ---------- */
const RUBRIC = [
  { c:"A", n:"Inquiring and analysing", st:"Stage 1 (game research and audience survey)", b:[["1–2","I listed a game or two with little explanation."],["3–4","I described two games and some features I could use."],["5–6","I analysed two games and surveyed my audience, explained what makes games fun and what I would borrow."],["7–8","I analysed games and my audience survey in detail, explained why features work for players, and justified design decisions with this evidence."]] },
  { c:"B", n:"Developing ideas", st:"Stages 1 and 2 (proposal, sprite, levels, plans)", b:[["1–2","My idea or levels are only partly described."],["3–4","My proposal and some of my five levels are described; some success criteria."],["5–6","Clear proposal, testable success criteria and detailed level designs with maps."],["7–8","Complete, justified proposal; detailed maps for all five (or more) levels with a clear difficulty curve; code plan and test plan that others could follow."]] },
  { c:"C", n:"Creating the solution", st:"Stage 3 (build, diary, test log)", b:[["1–2","Part of the game works; little record of the build."],["3–4","A playable game with some features; a basic diary and log."],["5–6","A playable game of five levels that follows most of my plan; regular diary and test log with bugs fixed."],["7–8","An excellent game of five or more levels that follows my plan with justified changes; skilful code (variables, events and messages, My Blocks or functions, clones or lists); thorough diary and test log."]] },
  { c:"D", n:"Evaluating", st:"Stage 4 (playtesting and evaluation)", b:[["1–2","I said whether my game worked."],["3–4","I tested my game and commented on some success criteria."],["5–6","I used feedback from testers, evaluated each criterion with evidence and suggested improvements."],["7–8","I evaluated every criterion with clear evidence, made and explained improvements, and judged the impact on my audience."]] }
];

/* ---------- checks: is a stage ready to submit? ----------
   One evaluator (evalField) decides every checklist item, so the side checklist, the Submit button and the
   "🤔 Why can't I submit?" pop-ups always agree. Reasons BLOCK submitting; advice never does.
   Spelling and grammar are NEVER reasons: they only appear as advice. */
const WRE = /[A-Za-z0-9À-ɏ'’-]+/g;
const toks = t => String(t == null ? "" : t).match(WRE) || [];
const txt = v => String(v == null ? "" : v).trim();
const norm = t => toks(t).map(w => w.toLowerCase()).join(" ");
const FILL = new Set(["idk","dunno","nothing","none","na","n/a","no","yes","ok","okay","test","testing","lorem","ipsum","blah","bla","hmm","hmmm","asdf","qwerty","xxx","stuff","things","etc","something","whatever","dont","know"]);
function mashWord(w){ const l = w.toLowerCase().replace(/['’-]/g, ""); if (/\d/.test(l)) return false;
  return (l.length >= 5 && !/[aeiouy]/.test(l)) || /(.)\1{3,}/.test(l) || /^(asdf|qwert|zxcv|hjkl|sdfg|dfgh|fghj|ghjk|jkl;)/.test(l); }
function trigrams(ws){ const s = new Set(); for (let i = 0; i + 2 < ws.length; i++) s.add(ws[i] + " " + ws[i + 1] + " " + ws[i + 2]); return s; }
/* blocking quality problems in one answer (never spelling or grammar) */
function quality(text, ex, fillOK){
  const ws = toks(text).map(w => w.toLowerCase()), out = []; if (!ws.length) return out;
  const mash = toks(text).filter(mashWord);
  if (mash.length >= 2 || (mash.length >= 1 && ws.length <= 4)) out.push("Part of it looks like random keys (\"" + mash[0] + "\"). Replace it with real words that answer the question. Spelling mistakes are fine; random letters are not.");
  if (!fillOK && ws.length <= 4 && ws.every(w => FILL.has(w))) out.push("\"" + txt(text) + "\" doesn't answer the question yet. Write what you actually think, found or plan.");
  if (ws.length >= 8 && new Set(ws).size / ws.length < 0.4) out.push("The same words are repeated again and again to reach the word count. Each sentence should add a new idea.");
  if (ex && ws.length >= 8){ const a = trigrams(ws), b = trigrams(toks(ex).map(w => w.toLowerCase())); let hit = 0; a.forEach(g => { if (b.has(g)) hit++; });
    if (a.size && hit / a.size >= 0.5) out.push("This is too close to the example answer (Coral Quest). The example only shows how much detail to write: write about YOUR game in your own words."); }
  return out;
}
/* non-blocking advice for one answer. D.spell (set by the student page) can add spelling suggestions. */
const VAGUE = /\b(good|nice|cool|fun|awesome|bad|stuff|things|amazing|great)\b/gi;
const NUMWORDS = /\b(\d+|one|two|three|four|five|six|seven|eight|nine|ten|twice|half|double|first|second|third|fourth|fifth|every|all|most|few|many|more|less|faster|slower)\b/i;
let SPELL = null;
function setSpell(fn){ SPELL = fn; }
function advice(text, f){
  const t = txt(text), out = []; if (!t) return out; const ws = toks(t);
  if (SPELL){ try { const bad = SPELL(t); if (bad && bad.length) out.push("Spelling: check " + bad.slice(0, 8).map(w => "\"" + w + "\"").join(", ") + (bad.length > 8 ? " and " + (bad.length - 8) + " more" : "") + ". Right-click a word with a red line for suggestions. (This won't stop you submitting.)"); } catch(e){} }
  if (/^[a-z]/.test(t) && ws.length >= 4) out.push("Grammar: start with a capital letter. (This won't stop you submitting.)");
  if (/(^|[\s(])i(?=[\s'’.,!?)]|$)/.test(t)) out.push("Grammar: write \"I\" as a capital letter. (This won't stop you submitting.)");
  if (ws.length >= 12 && !/[.!?)"'’]\s*$/.test(t)) out.push("Grammar: end your sentences with a full stop. (This won't stop you submitting.)");
  if (t.split(/[.!?]+/).some(s => toks(s).length > 40)) out.push("One sentence is very long. Split it into two so it's easier to read.");
  const vague = (t.match(VAGUE) || []).length; if (vague >= 2 && !/\bbecause\b|\bso\b/i.test(t)) out.push("You used words like \"good\", \"fun\" or \"cool\". Say WHY: add \"because…\" with a specific reason.");
  if (f && f.nums && ws.length >= 5 && !NUMWORDS.test(t)) out.push("Add numbers to make it testable: how many, how long, how fast, which level?");
  return out;
}
function rowsOK(rows, f){ const rs = (rows || []).filter(r => r && f.cols.some(c => txt(r[c.id])));
  const good = rs.filter(r => f.cols.every(c => c.opt || (c.sel ? !!r[c.id] : (words(r[c.id]) >= (c.min || 1) && !quality(r[c.id], f.ex, c.fillOK).length))));
  return { have: good.length, need: f.minRows || 1 }; }
function pixCount(s){ return String(s || "").split("").filter(ch => ch !== "0" && ch !== ".").length; }
function levelCount(all){ return Math.max(MIN_LEVELS, parseInt(((all || {}).s1 || {}).levelCount, 10) || MIN_LEVELS); }
function critList(all){ return (((all || {}).s1 || {}).criteria || []).filter(r => String(r.c || "").trim()); }
function linkKind(v){ const s = txt(v);
  if (/^https:\/\/(arcade\.makecode\.com|makecode\.com)\/\S+$/i.test(s)) return "makecode";
  if (/^https:\/\/scratch\.mit\.edu\/projects\/\d{3,}(\/[\w\/#?=&.-]*)?$/i.test(s)) return "scratch";
  if (/^https:\/\/([\w-]+\.)?(1drv\.ms|onedrive\.live\.com|sharepoint\.com)\/\S+$/i.test(s)) return "onedrive";
  return ""; }
function linkOK(v){ return !!linkKind(v); }
function platform(all){ const p = (((all || {}).s1 || {}).platform) || ""; return /scratch/i.test(p) ? "scratch" : /makecode/i.test(p) ? "makecode" : ""; }
function mapCount(m, k){ return m && m.d ? m.d.split("").filter(x => x === k).length : 0; }
const short = l => String(l).split(":")[0].split(" (")[0].split("?")[0];
const plural = (n, w) => n + " " + w + (n === 1 ? "" : "s");

/* is an earlier answer in this stage (or an earlier level) word-for-word the same? */
function dupLabel(k, all, f, v){
  const n = norm(v); if (toks(v).length < 6) return "";
  for (const g of (F[k] || [])){ if (g === f) break; if (g.type !== "area" && g.type !== "text") continue;
    if (norm(((all || {})[k] || {})[g.id]) === n) return g.label; }
  return ""; }

/* evaluate one workbook field → { ok, info, reasons[], advice[], tips[] } */
function evalField(k, all, f){
  const d = (all || {})[k] || {}, v = d[f.id], R = [], A = [], T = (f.hint || []).slice();
  let ok = true, info = "";
  if (f.type === "text" || f.type === "area"){
    const w = words(v), min = f.min || 1; info = min > 1 ? w + "/" + min + " words" : "";
    if (!txt(v)) R.push("This box is empty.");
    else if (w < min) R.push("You have written " + plural(w, "word") + "; this task needs at least " + min + ". Add " + (min - w) + " more, using the ideas below.");
    R.push(...quality(v, f.ex));
    const dup = dupLabel(k, all, f, v); if (dup) R.push("This is exactly the same as your answer to \"" + short(dup) + "\". Each box asks something different: answer this question on its own.");
    A.push(...advice(v, f));
  }
  else if (f.type === "select"){ if (!d[f.id]) R.push("You haven't chosen an option yet. Open the list and pick one."); }
  else if (f.type === "rows"){
    const r = rowsOK(v, f), rows = v || []; info = r.have + "/" + r.need + " complete";
    const anyRow = rows.some(row => row && f.cols.some(c => txt(row[c.id])));
    if (!anyRow) R.push("The table is empty. Fill in at least " + plural(r.need, "row") + ", every box in each row.");
    else if (r.have < r.need) R.push("You have " + plural(r.have, "complete row") + "; you need at least " + r.need + ".");
    const n = anyRow ? Math.max(r.need, rows.length) : 0;
    for (let i = 0; i < n; i++){ const row = rows[i] || {}, started = f.cols.some(c => txt(row[c.id]));
      if (!started){ if (i < r.need) R.push("Row " + (i + 1) + " is empty."); continue; }
      const miss = [];
      f.cols.forEach(c => { if (c.opt) return;
        if (c.sel){ if (!row[c.id]) miss.push("\"" + short(c.label) + "\": choose an option"); return; }
        const w = words(row[c.id]), min = c.min || 1;
        if (!txt(row[c.id])) miss.push("\"" + short(c.label) + "\" is empty");
        else if (w < min) miss.push("\"" + short(c.label) + "\" has " + w + " of " + min + " words");
        quality(row[c.id], f.ex, c.fillOK).forEach(q => miss.push("\"" + short(c.label) + "\": " + q.replace(/\.$/, ""))); });
      if (miss.length){
        if (r.have >= r.need) A.push("Row " + (i + 1) + " is started but not finished (" + miss.join("; ") + "). You already have enough complete rows, so this won't stop you: finish it or remove it with ✕.");
        else miss.forEach(m => R.push("Row " + (i + 1) + " → " + m + ".")); }
      f.cols.forEach(c => { if (!c.sel) advice(row[c.id], c).forEach(a => { if (A.indexOf(a) < 0) A.push(a); }); });
    }
  }
  else if (f.type === "checks"){ const on = (v || []).filter(o => f.options.indexOf(o) >= 0), need = f.minChecks || 1; info = on.length + "/" + need + " ticked";
    if (on.length < need) R.push("You have ticked " + on.length + " of the " + need + " needed. Only tick things that are true" + (k === "s3" ? " and WORK in your game." : "."));
    (f.must || []).forEach(i => { if (on.indexOf(f.options[i]) < 0) R.push("★ Must be ticked: \"" + f.options[i] + "\"." + (k === "s3" ? " If it doesn't work yet, that's your next job." : "")); }); }
  else if (f.type === "pixel"){ const n = pixCount(v), need = f.minPix || 1; info = n + " pixels";
    if (n < need) R.push("You have coloured " + plural(n, "pixel") + "; colour at least " + need + " so your character has a clear shape."); }
  else if (f.type === "controls"){ const c = v || {}, n = BUTTONS.filter(b => txt(c[b[0]])).length, need = f.min || 3; info = n + "/6 buttons";
    if (n < need) R.push("You have described " + plural(n, "control") + "; describe at least " + need + ". Write \"not used\" for buttons you don't need."); }
  else if (f.type === "link"){ const s = txt(v);
    if (!s) R.push("There is no link yet. Follow the steps in \"How to do this section\" above to copy your share link.");
    else if (!linkKind(s)){
      if (/scratch\.mit\.edu\/projects\/editor/i.test(s)) R.push("That is the link to an unsaved Scratch editor, not your project. Sign in, save your project, click Share, then copy the address (scratch.mit.edu/projects/ followed by numbers).");
      else if (/scratch\.mit\.edu/i.test(s)) R.push("That Scratch link doesn't point to a project. It must look like https://scratch.mit.edu/projects/123456789.");
      else R.push("This doesn't look like a share link. It must start with https://scratch.mit.edu/projects/, https://makecode.com/ or https://arcade.makecode.com/, or be a OneDrive share link."); } }
  else if (f.type === "criteria"){ const L = critList(all), ev = v || {}; let n = 0;
    if (!L.length) R.push("You have no success criteria yet. Write them in Stage 1 first: they appear here automatically.");
    L.forEach((r, i) => { const e = ev[i] || {}, w = words(e.e), q = quality(e.e, "");
      if (!e.r) R.push("Criterion " + (i + 1) + " (\"" + String(r.c).slice(0, 50) + "\"): choose Met, Partly met or Not met.");
      if (w < 10) R.push("Criterion " + (i + 1) + ": the evidence has " + w + " of 10 words. Say who tested, what happened and give a number.");
      q.forEach(x => R.push("Criterion " + (i + 1) + ": " + x));
      if (e.r && w >= 10 && !q.length) n++; advice(e.e).forEach(a => { if (A.indexOf(a) < 0) A.push(a); }); });
    info = L.length ? n + "/" + L.length : "write your criteria in Stage 1 first"; }
  ok = !R.length;
  return { ok, info, reasons:R, advice:A, tips:T };
}
/* evaluate one level (or one field of it) in Stage 2 */
function evalLevel(all, i, onlyField){
  const lv = (((all || {}).s2 || {}).levels) || [], L = lv[i] || {}, R = [], A = [], T = [];
  LEVEL_FIELDS.forEach(x => { if (onlyField && x.id !== onlyField) return;
    const nm = short(x.label).toLowerCase();
    if (x.type === "map"){ const m = L.map;
      if (!m || !m.d) R.push("No map yet: choose a map size and draw the level.");
      else { if (mapCount(m, "S") < 1) R.push("The map has no 🙂 player start."); if (mapCount(m, "G") + mapCount(m, "B") < 1) R.push("The map has no 🚪 goal (or 👹 boss).");
        const filled = m.d.replace(/[.]/g, "").length; if (filled < 15) R.push("The map is almost empty (" + filled + " squares used). Add walls, platforms, enemies and collectibles: at least 15 squares.");
        for (let j = 0; j < i; j++){ const P = lv[j] || {}; if (P.map && P.map.d && P.map.d === m.d && filled >= 15){ R.push("This map is exactly the same as Level " + (j + 1) + ". Every level needs its own layout."); break; } } }
      if (onlyField) T.push("Place the start and goal first, then draw the route between them.", "Use the 🧱 button to add walls round the edge."); }
    else if (x.type === "select"){ if (!L[x.id]) R.push("Choose the " + nm + "."); }
    else { const w = words(L[x.id]), min = x.min || 1;
      if (!txt(L[x.id])) R.push("\"" + short(x.label) + "\" is empty.");
      else if (w < min) R.push("\"" + short(x.label) + "\" has " + w + " of " + min + " words.");
      quality(L[x.id], LEVEL_EX).forEach(q => R.push("\"" + short(x.label) + "\": " + q));
      if (toks(L[x.id]).length >= 6) for (let j = 0; j < i; j++){ if (norm((lv[j] || {})[x.id]) === norm(L[x.id])){ R.push("\"" + short(x.label) + "\" is word-for-word the same as Level " + (j + 1) + ". Describe THIS level."); break; } }
      advice(L[x.id], x).forEach(a => { if (A.indexOf(a) < 0) A.push(a); });
      if (onlyField && LEVEL_HINTS[x.id]) T.push(...LEVEL_HINTS[x.id]); }
  });
  return { ok: !R.length, reasons:R, advice:A, tips:T };
}
function checks(stageKey, all){
  const out = [];
  (F[stageKey] || []).forEach(f => {
    if (f.sec || f.opt) return;
    if (f.type === "levels"){
      for (let i = 0; i < levelCount(all); i++){ const e = evalLevel(all, i);
        out.push({ id:"levels", lv:i, label:"Level " + (i + 1) + " fully designed", ok:e.ok, info: e.ok ? "" : e.reasons.length + " thing" + (e.reasons.length === 1 ? "" : "s") + " to fix" }); }
      return; }
    const e = evalField(stageKey, all, f);
    out.push({ id:f.id, label: f.type === "criteria" ? "Every success criterion evaluated with evidence (10+ words)" : f.label, ok:e.ok, info:e.info });
  });
  return out;
}
function percent(stageKey, all){ const c = checks(stageKey, all); return c.length ? Math.round(c.filter(x => x.ok).length / c.length * 100) : 0; }
/* "why can't I submit?" for one task (id) or one level (lv), or every task in the stage */
function diagnose(stageKey, all, id, lv, levelField){
  if (id === "levels") return Object.assign({ label:"Level " + (lv + 1) + (levelField ? ": " + short((LEVEL_FIELDS.find(x => x.id === levelField) || {}).label || "") : "") }, evalLevel(all, lv, levelField));
  const f = (F[stageKey] || []).find(x => x.id === id); if (!f) return null;
  const e = evalField(stageKey, all, f); if (f.opt){ e.advice = e.reasons.concat(e.advice); e.reasons = []; e.ok = true; }
  return Object.assign({ label:f.label }, e);
}
function diagnoseStage(stageKey, all){
  const out = [];
  (F[stageKey] || []).forEach(f => { if (f.sec) return;
    if (f.type === "levels"){ for (let i = 0; i < levelCount(all); i++) out.push(Object.assign({ id:"levels", lv:i }, diagnose(stageKey, all, "levels", i))); return; }
    out.push(Object.assign({ id:f.id }, diagnose(stageKey, all, f.id))); });
  return out;
}

/* ---------- read-only views (also used in the staff dashboard) ---------- */
function pixelHTML(s, px){ s = String(s || ""); px = px || 8; if (!s) return "";
  let h = `<div style="display:inline-grid;grid-template-columns:repeat(16,${px}px);border:1px solid #ccd;background:repeating-conic-gradient(#eee 0 25%,#fff 0 50%) 0 0/${px}px ${px}px">`;
  for (let i = 0; i < 256; i++){ const v = parseInt(s[i] || "0", 16) || 0; h += `<i style="width:${px}px;height:${px}px;background:${v ? PALETTE[v] : "transparent"}"></i>`; }
  return h + "</div>"; }
function mapHTML(m, px){ if (!m || !m.d) return "<i>No map drawn</i>"; px = px || 14;
  let h = `<div style="display:inline-grid;grid-template-columns:repeat(${m.w},${px}px);border:2px solid #1B2D4E;max-width:100%;overflow:auto">`;
  for (let i = 0; i < m.w * m.h; i++){ const t = TILE[m.d[i]] || TILE["."]; h += `<i title="${esc(t.n)}" style="width:${px}px;height:${px}px;background:${t.c};font-size:${Math.round(px * .7)}px;line-height:${px}px;text-align:center;font-style:normal;outline:1px solid rgba(0,0,0,.06)">${t.e}</i>`; }
  return h + "</div>"; }
function mapKey(m){ if (!m || !m.d) return ""; return TILES.filter(t => t.k !== "." && mapCount(m, t.k)).map(t => `${t.e || "■"} ${esc(t.n)}: ${mapCount(m, t.k)}`).join(" · "); }
function imgLiteral(s){ s = String(s || ""); let out = "img`\n"; for (let r = 0; r < 16; r++){ let row = "    "; for (let c = 0; c < 16; c++){ const v = parseInt(s[r * 16 + c] || "0", 16) || 0; row += (v ? v.toString(16) : ".") + (c < 15 ? " " : ""); } out += row + "\n"; } return out + "`"; }
const para = t => `<div style="white-space:pre-wrap">${esc(t || "") || "<i style='color:#999'>(empty)</i>"}</div>`;
function fieldHTML(f, d, all){
  const v = d[f.id];
  if (f.type === "rows"){ const rs = (v || []).filter(r => f.cols.some(c => String(r[c.id] || "").trim())); if (!rs.length) return "<i style='color:#999'>(none)</i>";
    return `<table style="border-collapse:collapse;width:100%;font-size:13px"><tr>${f.cols.map(c => `<th style="text-align:left;border:1px solid #ccd;background:#eef1f7;padding:4px 6px">${esc(c.label)}</th>`).join("")}</tr>${rs.map(r => `<tr>${f.cols.map(c => `<td style="border:1px solid #ccd;padding:4px 6px;vertical-align:top;white-space:pre-wrap">${esc(r[c.id] || "")}</td>`).join("")}</tr>`).join("")}</table>`; }
  if (f.type === "checks") return `<ul style="margin:0;padding-left:18px">${f.options.map(o => `<li>${(v || []).indexOf(o) >= 0 ? "✅" : "⬜"} ${esc(o)}</li>`).join("")}</ul>`;
  if (f.type === "pixel") return v ? pixelHTML(v, 9) : "<i style='color:#999'>(not drawn)</i>";
  if (f.type === "controls"){ const c = v || {}; return `<table style="border-collapse:collapse;font-size:13px">${BUTTONS.map(b => `<tr><td style="border:1px solid #ccd;padding:3px 8px;font-weight:700">${b[1]}</td><td style="border:1px solid #ccd;padding:3px 8px">${esc(c[b[0]] || "")}</td></tr>`).join("")}</table>`; }
  if (f.type === "link") return v ? `<a href="${esc(v)}" target="_blank" rel="noopener">${esc(v)}</a>${linkOK(v) ? "" : " <b style='color:#a3172a'>(not a Scratch, MakeCode or OneDrive share link)</b>"}` : "<i style='color:#999'>(no link)</i>";
  if (f.type === "criteria"){ const L = critList(all), ev = v || {}; if (!L.length) return "<i>No criteria</i>";
    return `<table style="border-collapse:collapse;width:100%;font-size:13px"><tr><th style="text-align:left;border:1px solid #ccd;background:#eef1f7;padding:4px 6px">Success criterion</th><th style="border:1px solid #ccd;background:#eef1f7;padding:4px 6px">Result</th><th style="text-align:left;border:1px solid #ccd;background:#eef1f7;padding:4px 6px">Evidence</th></tr>${L.map((r, i) => { const e = ev[i] || {}; return `<tr><td style="border:1px solid #ccd;padding:4px 6px">${esc(r.c)}</td><td style="border:1px solid #ccd;padding:4px 6px;white-space:nowrap">${esc(e.r || "")}</td><td style="border:1px solid #ccd;padding:4px 6px;white-space:pre-wrap">${esc(e.e || "")}</td></tr>`; }).join("")}</table>`; }
  if (f.type === "levels"){ const lv = v || [], n = Math.max(levelCount(all), lv.length);
    let h = ""; for (let i = 0; i < n; i++){ const L = lv[i] || {}; if (!L.name && !(L.map && L.map.d) && i >= levelCount(all)) continue;
      h += `<div style="border:1px solid #ccd;border-left:5px solid #DC2B3E;border-radius:8px;padding:10px 12px;margin:10px 0;page-break-inside:avoid"><h4 style="margin:0 0 6px">Level ${i + 1}: ${esc(L.name || "")} <span style="font-weight:400;color:#5B6782">· difficulty ${esc(L.difficulty || "?")}/5 · ${esc(L.time || "")}</span></h4>
        <div>${mapHTML(L.map, 12)}</div><div style="font-size:12px;color:#5B6782;margin:4px 0 8px">${mapKey(L.map)}</div>
        ${LEVEL_FIELDS.filter(x => x.type === "area").map(x => `<div style="margin-top:6px"><b style="font-size:12.5px;color:#1B2D4E">${esc(x.label)}</b>${para(L[x.id])}</div>`).join("")}</div>`; }
    return h; }
  return para(v);
}
function render(stageKey, all){
  const d = (all || {})[stageKey] || {}; let h = "";
  (F[stageKey] || []).forEach(f => {
    if (f.sec){ h += `<h3 style="margin:16px 0 6px;color:#DC2B3E;font-size:15px;border-bottom:2px solid #eee;padding-bottom:3px">${esc(f.sec)}${f.crit ? ` <span style="font-weight:400;color:#5B6782;font-size:12px">· Criterion ${f.crit}</span>` : ""}</h3>`; return; }
    if (f.opt && !d[f.id]) return;
    h += `<div style="margin:8px 0;page-break-inside:avoid"><div style="font-weight:800;font-size:13px;color:#1B2D4E;margin-bottom:2px">${esc(f.label)}</div>${f.type === "select" ? para(d[f.id]) : fieldHTML(f, d, all)}</div>`;
  });
  return h;
}

return { esc, words, PALETTE, PAL_NAMES, TILES, TILE, MAP_SIZES, STAGES, WEEKS, F, LEVEL_FIELDS, LEVEL_HINTS, LEVEL_EX, BUTTONS, MILESTONES, MUST, PLATFORMS, MIN_LEVELS, MAX_LEVELS, TOOLKIT, TOOL_TAGS, idea, RUBRIC,
  checks, percent, levelCount, critList, linkOK, linkKind, platform, mapCount, pixelHTML, mapHTML, mapKey, imgLiteral, render, fieldHTML,
  diagnose, diagnoseStage, quality, advice, setSpell, SWITCH:"cs7gd" };
})();
