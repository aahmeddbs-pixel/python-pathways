/* Grade 7 Computer Science · Game Development unit · Scratch Academy
   24 lessons from Beginner to Advanced that teach everything needed to build a game of at least five levels in Scratch,
   plus Scratch versions of the toolkit recipes. Used by game-dev.html. Block pictures are drawn by scratchblocks.min.js. */
window.SA = (function(){
"use strict";

const LEVELS = [
  { k:"Beginner",     icon:"🟢", blurb:"New to Scratch? Start here. These six lessons are the building blocks of every program: sequence, variables, selection, operators, loops and problem-solving." },
  { k:"Intermediate", icon:"🟡", blurb:"Now make things happen in a game: events and messages, smooth controls, animation, collisions, lives, timers and sound." },
  { k:"Advanced",     icon:"🔴", blurb:"The skills that turn a demo into a real game of five or more levels: gravity, clones, My Blocks, lists, a level engine, enemy AI, scrolling, menus, debugging and publishing." }
];

/* Each lesson: what you learn, why it matters for your game, an explanation, key words, the blocks, a step-by-step task,
   a challenge and a 3-question check. A lesson is marked done when all 3 questions are answered correctly. */
const LESSONS = [
/* ---------------- BEGINNER ---------------- */
{ id:"b1", lvl:"Beginner", icon:"▶", title:"Introduction to programming and sequencing",
  learn:"I can find my way around Scratch and write a sequence of instructions that runs in the right order.",
  game:"Every game starts with a sequence: put the player in place, show the title, start the music.",
  explain:[
    "A program is a list of instructions for a computer. In Scratch you build programs by snapping blocks together like jigsaw pieces.",
    "The Scratch screen has four parts: the Stage (top right, where your game runs, 480 × 360 pixels), the Sprite list (under the Stage, your characters and objects), the Block palette (left, blocks sorted by colour) and the Code area (middle, where you build scripts).",
    "Sequence means the blocks run one after another, from top to bottom. The order matters: if you 'move' before you 'go to', the sprite ends up somewhere different.",
    "A script starts with a hat block, such as 'when green flag clicked'. Without a hat block, the script never runs on its own."
  ],
  vocab:[["Program","A set of instructions a computer follows"],["Sequence","Instructions carried out in order, one after the other"],["Sprite","A character or object that runs code"],["Stage","The area where your project plays; it has backdrops"],["Hat block","A rounded-top block that starts a script"]],
  code:`when green flag clicked
go to x: (-150) y: (0)
say [Hello! I'm Pip.] for (2) seconds
move (100) steps
say [Watch me jump!] for (1) seconds
change y by (50)
wait (0.3) seconds
change y by (-50)`,
  steps:["Go to scratch.mit.edu and click Create (sign in if your teacher has given you a class account).","Click the yellow 'Events' circle and drag 'when green flag clicked' into the Code area.","Add the blocks above underneath it, in the same order. Change the words to your own.","Click the green flag ▶ above the Stage and watch. Then click the red stop sign.","Swap the order of two blocks and run it again. What changed? That is why sequence matters.","Rename your project at the top: 'B1 Sequencing' and click File → Save now."],
  challenge:"Make your sprite walk round the four corners of the Stage, saying the name of each corner. Use 'glide (1) secs to x: () y: ()'.",
  quiz:[
    { q:"What does 'sequence' mean in programming?", o:["Instructions run one after another in order","Instructions repeat forever","The computer chooses which instruction to run","Instructions run all at the same time"], a:0, why:"Sequence is order: top to bottom, one at a time." },
    { q:"Which block starts a script when you click ▶?", o:["move (10) steps","when green flag clicked","forever","say [Hello!]"], a:1, why:"Hat blocks like 'when green flag clicked' start scripts." },
    { q:"How big is the Scratch Stage?", o:["160 × 120 pixels","480 × 360 pixels","1920 × 1080 pixels","100 × 100 pixels"], a:1, why:"x goes from -240 to 240 and y from -180 to 180: that's 480 × 360." }
  ] },

{ id:"b2", lvl:"Beginner", icon:"📦", title:"Sequence and variables",
  learn:"I can create variables and use them to store and change information like score and lives.",
  game:"Score, lives, level, time left and speed are all variables. Your five-level game needs a 'level' variable to know where the player is.",
  explain:[
    "A variable is a named box that stores one value. The value can change while the program runs: that is why it is called a variable.",
    "Make one in Variables → Make a Variable. Choose 'For all sprites' for things the whole game needs (score, lives, level).",
    "'set' puts a new value in the box. 'change … by' adds to it (use a negative number to take away). Always SET variables at the start of the game, or the old value from last time stays.",
    "Tick the box next to a variable to show it on the Stage (a 'watcher'). Players can then see their score."
  ],
  vocab:[["Variable","A named store for a value that can change"],["Initialise","Give a variable its starting value"],["Watcher","The box on the Stage that shows a variable's value"],["Global variable","'For all sprites': every sprite can use it"]],
  code:`when green flag clicked
set [score v] to (0)
set [lives v] to (3)
set [level v] to (1)
say (join [Lives: ] (lives)) for (2) seconds

when this sprite clicked
change [score v] by (1)`,
  steps:["Make three variables, For all sprites: score, lives and level.","Build the first script: set all three at the start.","Build the second script: clicking the sprite adds 1 to score.","Click ▶, click the sprite five times. Watch the score watcher.","Click ▶ again. Does the score go back to 0? If it does, your initialising works.","Remove the 'set [score v] to (0)' block and test again to see the bug it prevents. Put it back."],
  challenge:"Add a 'clicks left' variable that starts at 10 and goes DOWN by 1 each click. When it reaches 0 the sprite says 'Out of clicks!' (you'll need the next lesson's 'if' to finish this).",
  quiz:[
    { q:"Why should you 'set' score to 0 when the green flag is clicked?", o:["So the score starts fresh every game","To make the score go up","To hide the score","It is not needed"], a:0, why:"Without it, the score from the last game is still in the box." },
    { q:"Which block takes away one life?", o:["set [lives v] to (1)","change [lives v] by (1)","change [lives v] by (-1)","show variable [lives v]"], a:2, why:"'change by' with a negative number subtracts." },
    { q:"What does 'For all sprites' mean?", o:["Only one sprite can use it","Every sprite (and the Stage) can read and change it","It is saved online","It can only hold words"], a:1, why:"Global variables are shared by the whole project." }
  ] },

{ id:"b3", lvl:"Beginner", icon:"🔀", title:"Selection",
  learn:"I can use 'if', 'if … else' and conditions so my program makes decisions.",
  game:"'If the player touches lava, lose a life.' 'If the player reaches the door, go to the next level.' Games are full of decisions.",
  explain:[
    "Selection means the program chooses what to do depending on a condition. A condition is a question with a true or false answer, shown by a pointed (hexagon) block.",
    "'if <condition> then' runs the blocks inside only when the condition is true. 'if … else' does one thing when it's true and something else when it's false.",
    "Most game checks happen inside a 'forever' loop, so Scratch asks the question again and again, many times a second.",
    "Sensing blocks give you conditions: 'key (space) pressed?', 'touching (Enemy)?', 'touching color [ ]?'."
  ],
  vocab:[["Selection","Choosing a path based on a condition"],["Condition","A question that is true or false"],["Boolean","A true/false value (hexagon-shaped block)"],["Branch","One of the paths an 'if … else' can take"]],
  code:`when green flag clicked
forever
  if <key (space v) pressed?> then
    switch costume to (jump v)
    say [Jump!]
  else
    switch costume to (stand v)
    say []
  end
  if <touching color [#ff2121]?> then
    go to x: (-200) y: (0)
  end
end`,
  steps:["Pick a sprite with at least two costumes (Costumes tab). Rename them 'stand' and 'jump'.","Build the script above. Draw a red shape on the backdrop to be 'lava'.","Click the colour square in 'touching color' and use the eyedropper to pick your lava.","Test: hold space, release space, drag the sprite onto the lava.","Explain to a partner why the 'if' blocks are inside 'forever'.","Save your project as 'B3 Selection'."],
  challenge:"Use 'if … else' so the sprite says 'Safe' when it is on green and 'Danger!' when it is on red.",
  quiz:[
    { q:"What shape are condition (Boolean) blocks?", o:["Rounded","Pointed hexagon","Square","C-shaped"], a:1, why:"True/false blocks are pointed so they fit the hexagon holes." },
    { q:"Why are game checks usually inside 'forever'?", o:["So they are checked again and again","So they only run once","To make the game slower","Forever is needed for every block"], a:0, why:"A check outside a loop only happens once, at the start." },
    { q:"In 'if … else', when do the 'else' blocks run?", o:["Always","When the condition is true","When the condition is false","Never"], a:2, why:"'else' is the path for false." }
  ] },

{ id:"b4", lvl:"Beginner", icon:"➗", title:"Operators",
  learn:"I can use arithmetic, comparison and logic operators, random numbers and join.",
  game:"Bonus points (time left × 10), random enemy positions, 'if score > 20 AND lives > 0': operators make your rules smarter.",
  explain:[
    "Arithmetic operators do maths: + − × ÷ and 'mod' (the remainder). They are round (reporter) blocks you drop into holes.",
    "Comparison operators compare two values: > (greater than), < (less than), = (equal). They give true or false.",
    "Logic operators join conditions: 'and' (both must be true), 'or' (at least one true), 'not' (flips true and false).",
    "'pick random (1) to (10)' gives a different number each time: great for surprises. 'join' sticks text together, e.g. 'Score: ' + score."
  ],
  vocab:[["Operator","A symbol or block that does maths, compares or combines"],["Comparison","Checks how two values relate: >, <, ="],["Logical operator","and, or, not"],["Random","A value chosen by chance"],["Concatenate","Join text together"]],
  code:`when green flag clicked
set [score v] to ((10) * (3))
go to x: (pick random (-200) to (200)) y: (150)
if <<(score) > (20)> and <(lives) > (0)>> then
  say (join [Great! Score: ] (score)) for (2) seconds
end
if <not <touching (Player v)?>> then
  say [Come and get me!] for (1) seconds
end`,
  steps:["Make a 'score' and 'lives' variable if you don't have them.","Build the script and run it five times: where does the sprite appear each time?","Change 10 × 3 to 10 × 1. Does the 'Great!' message still appear? Why not?","Change 'and' to 'or'. Predict, then test.","Use 'join' to make the sprite say 'Lives left: 3'."],
  challenge:"Make a 'bonus' at the end of a level: bonus = time left × 10, then add it to the score and say 'Bonus: …'.",
  quiz:[
    { q:"What does 'and' need to be true?", o:["Only the first condition","At least one condition","Both conditions","Neither condition"], a:2, why:"'and' is true only when both sides are true." },
    { q:"Which block makes a sprite appear in a different place each game?", o:["go to x: (0) y: (0)","go to x: (pick random (-200) to (200)) y: (0)","move (10) steps","set x to (100)"], a:1, why:"'pick random' chooses a new number every time it runs." },
    { q:"What does 'join [Score: ] (score)' make when score is 5?", o:["Score: 5","5Score:","Score + 5","10"], a:0, why:"join sticks the text and the value together in order." }
  ] },

{ id:"b5", lvl:"Beginner", icon:"🔁", title:"Count-controlled iteration",
  learn:"I can use 'repeat (n)' to run blocks a set number of times and 'forever' for loops that never stop.",
  game:"Walking animations, flashing when hit, moving an enemy 50 steps then turning round: all count-controlled loops.",
  explain:[
    "Iteration means repeating. Count-controlled iteration repeats a FIXED number of times: 'repeat (4)' runs the blocks inside exactly four times.",
    "Loops make code shorter. A square needs 'move, turn' four times: one 'repeat (4)' instead of eight blocks.",
    "'forever' is an infinite loop: it never stops until the game stops. Use it for checks that must always happen (controls, collisions).",
    "Put a small 'wait' inside animation loops, or everything happens too fast to see."
  ],
  vocab:[["Iteration","Repeating a set of instructions"],["Count-controlled loop","Repeats a set number of times: repeat (n)"],["Infinite loop","A loop that never ends: forever"],["Nested loop","A loop inside another loop"]],
  code:`when green flag clicked
repeat (4)
  move (100) steps
  turn right (90) degrees
  wait (0.5) seconds
end
repeat (10)
  move (10) steps
  next costume
  wait (0.1) seconds
end`,
  steps:["Build the first 'repeat (4)'. Run it: what shape does the sprite trace?","Change 4 to 3 and 90 to 120. What shape now?","Build the second loop: a 10-step walk with costume changes.","Take the 'wait' out. What happens? Put it back.","Make the sprite flash 5 times using 'repeat (5)' with 'hide', 'wait', 'show', 'wait'."],
  challenge:"Use a nested loop (a repeat inside a repeat) to make the sprite walk a square three times, flashing at every corner.",
  quiz:[
    { q:"How many times does 'repeat (4)' run the blocks inside it?", o:["Once","Four times","Forever","Until a key is pressed"], a:1, why:"Count-controlled: the number decides how many times." },
    { q:"Which loop should check the player's controls all game?", o:["repeat (10)","forever","repeat until","No loop is needed"], a:1, why:"Controls must be checked the whole time the game runs." },
    { q:"Why add 'wait (0.1) seconds' in an animation loop?", o:["To slow it down so you can see each costume","To stop the game","To make it faster","To change the sprite's colour"], a:0, why:"Without a wait, the frames change too fast to see." }
  ] },

{ id:"b6", lvl:"Beginner", icon:"🧩", title:"Problem-solving",
  learn:"I can break a big problem into small parts (decomposition), plan an algorithm and debug my code.",
  game:"A five-level game is a BIG problem. Decompose it: player, controls, Level 1, enemies, score, Levels 2 to 5, ending. Build and test one part at a time.",
  explain:[
    "Decomposition: break the problem into smaller problems you can solve one by one. 'Make a game' is too big; 'make the player move left and right' is not.",
    "Abstraction: focus on what matters and ignore details that don't (your first enemy can be a red square; make it pretty later).",
    "Algorithm: the steps to solve a problem, in order. Plan it in plain English first with 'When … then …' rules.",
    "Debugging: when it goes wrong, (1) say what SHOULD happen, (2) find where it goes wrong, (3) change ONE thing, (4) test again. Use 'say' blocks to show variable values while you test."
  ],
  vocab:[["Decomposition","Breaking a problem into smaller parts"],["Abstraction","Removing unnecessary detail"],["Algorithm","Step-by-step instructions to solve a problem"],["Bug","A mistake in code"],["Debugging","Finding and fixing bugs"]],
  code:`when green flag clicked
set [lives v] to (3)
forever
  if <touching (Enemy v)?> then
    change [lives v] by (-1)
    say (lives) for (0.5) seconds
    go to x: (-200) y: (0)
  end
end`,
  steps:["Write the algorithm for 'the player loses a life when touching an enemy' in three plain sentences before coding.","Build the script. Add an 'Enemy' sprite in the middle of the Stage.","Remove 'go to x: (-200) y: (0)' and test. Why do all the lives disappear at once? (The player is still touching the enemy.)","Put the block back. The 'say (lives)' block is a debugging tool: it shows you the value.","Decompose your own game idea into at least eight small jobs and put them in build order."],
  challenge:"Find the bug: a friend's coin adds 50 points instead of 1. Explain the likely cause and the fix (hint: what happens to the coin after it's touched?).",
  quiz:[
    { q:"What is decomposition?", o:["Deleting code","Breaking a big problem into smaller ones","Making the game harder","Adding more sprites"], a:1, why:"Small problems are easier to solve and test." },
    { q:"Lives drop from 3 to 0 instantly when touching an enemy. Most likely cause?", o:["The variable is broken","The player is still touching the enemy on the next loop","Scratch can't count","The enemy is too small"], a:1, why:"The forever loop checks again before the player moves away." },
    { q:"What is the BEST first step when you find a bug?", o:["Delete everything","Change lots of blocks at once","Say what should happen, then find where it goes wrong","Ask someone to rebuild it"], a:2, why:"Test one change at a time against what you expect." }
  ] },

/* ---------------- INTERMEDIATE ---------------- */
{ id:"i1", lvl:"Intermediate", icon:"⏳", title:"Condition-controlled iteration",
  learn:"I can use 'repeat until' and 'wait until' to loop until something happens.",
  game:"'Repeat until the boss's health is 0', 'wait until the player presses space to start', 'move until touching a wall'.",
  explain:[
    "Condition-controlled iteration repeats until a condition becomes true. You don't know how many times it will loop: it depends on what happens in the game.",
    "'repeat until <condition>' checks the condition BEFORE each loop. When it's true, Scratch moves on to the blocks after the loop.",
    "'wait until <condition>' pauses the script until the condition is true: perfect for 'press space to start'.",
    "Compare: 'repeat (10)' = count-controlled (you know the number). 'repeat until' = condition-controlled (you know the goal)."
  ],
  vocab:[["Condition-controlled loop","Repeats until a condition is true"],["repeat until","Loops while the condition is still false"],["wait until","Pauses until a condition is true"]],
  code:`when green flag clicked
go to x: (-200) y: (0)
say [Press space to start]
wait until <key (space v) pressed?>
say []
repeat until <touching (Door v)?>
  move (2) steps
end
say [I made it!] for (2) seconds`,
  steps:["Add a 'Door' sprite on the right of the Stage.","Build the script. Test: nothing should move until you press space.","Move the door further away. Does the loop still work? (Yes: it doesn't care how many steps.)","Change the loop to 'repeat (50)'. What goes wrong when the door moves?","Write one sentence explaining when you would choose each type of loop."],
  challenge:"Make an enemy that patrols 'repeat until touching color [wall]', then turns round and does it again, forever.",
  quiz:[
    { q:"Which loop fits 'keep moving until you reach the door'?", o:["repeat (10)","repeat until <touching (Door v)?>","forever","No loop"], a:1, why:"You don't know the number of steps, only the goal." },
    { q:"What does 'wait until <key (space v) pressed?>' do?", o:["Waits 1 second","Pauses the script until space is pressed","Presses space","Repeats forever"], a:1, why:"The script continues only when the condition becomes true." },
    { q:"'repeat (10)' is…", o:["Condition-controlled","Count-controlled","Selection","An event"], a:1, why:"It runs a fixed number of times." }
  ] },

{ id:"i2", lvl:"Intermediate", icon:"📣", title:"Events and broadcasts",
  learn:"I can use event blocks and broadcast messages so sprites work together.",
  game:"Broadcasts are how a multi-level game is organised: 'start level', 'level complete', 'game over', 'you win'. Every sprite listens and gets ready.",
  explain:[
    "An event is something that happens: the green flag, a key press, a click, a message. Event (hat) blocks start scripts when their event happens.",
    "Broadcast sends a message to EVERY sprite and the Stage. Any script that starts with 'when I receive [that message]' runs.",
    "'broadcast and wait' waits until every receiving script has finished before going on. Use it when order matters.",
    "Good message names describe what's happening: 'start level', 'player hit', 'level complete', 'game over'."
  ],
  vocab:[["Event","Something that happens that a program can respond to"],["Broadcast","Send a message to all sprites"],["Receiver","A script starting with 'when I receive'"],["Event-driven","A program that reacts to events rather than running top to bottom"]],
  code:`when green flag clicked
switch backdrop to (Title v)
hide
wait until <key (space v) pressed?>
broadcast (start game v)

when I receive [start game v]
switch backdrop to (Level 1 v)
go to x: (-200) y: (-120)
show

when [r v] key pressed
broadcast (start game v)`,
  steps:["Paint two backdrops on the Stage and name them 'Title' and 'Level 1'. Write your game's name on Title.","Build the scripts on your player sprite.","Make a new message called 'start game' in the broadcast dropdown.","Add a second sprite (an enemy) with its own 'when I receive [start game v]' script that shows it and puts it in place.","Test: does everything start together when you press space? Does R restart?"],
  challenge:"Add a 'game over' message: when lives reach 0, broadcast it. The Stage switches to a 'Game Over' backdrop and every sprite hides.",
  quiz:[
    { q:"Who receives a broadcast?", o:["Only the sprite that sent it","Every sprite and the Stage","Only the Stage","Nobody until you click it"], a:1, why:"Broadcasts go to everyone; only matching 'when I receive' scripts run." },
    { q:"Which is the best message name for moving to a new level?", o:["message1","start level","go","abc"], a:1, why:"Clear names make your code readable and easier to debug." },
    { q:"Why use 'broadcast and wait'?", o:["To make it louder","To wait until all receiving scripts finish","To send it twice","It's the same as broadcast"], a:1, why:"Use it when the next block must happen after everyone is ready." }
  ] },

{ id:"i3", lvl:"Intermediate", icon:"🕹", title:"Movement and controls",
  learn:"I can program smooth arrow-key movement, facing direction and stopping at walls.",
  game:"Good controls are the most important part of how a game feels. Players quit games that feel slippery or slow.",
  explain:[
    "'when [right arrow] key pressed' is jerky (it waits, then repeats). Smooth movement uses 'forever' + 'if <key pressed?>' + 'change x by'.",
    "Use a 'speed' variable instead of a number, so a power-up can change it later.",
    "'point in direction (90)' faces right, (-90) faces left. Set rotation style to 'left-right' so the sprite doesn't turn upside down.",
    "To stop at walls in a top-down game: move, then if touching the wall colour, move back the same amount."
  ],
  vocab:[["x / y","Position across (x) and up (y)"],["Direction","90 = right, -90 = left, 0 = up, 180 = down"],["Rotation style","How a sprite turns: all around, left-right or don't rotate"],["Collision","When two things touch"]],
  code:`when green flag clicked
set [speed v] to (4)
set rotation style [left-right v]
forever
  if <key (right arrow v) pressed?> then
    point in direction (90)
    change x by (speed)
  end
  if <key (left arrow v) pressed?> then
    point in direction (-90)
    change x by ((0) - (speed))
  end
  if <key (up arrow v) pressed?> then
    change y by (speed)
  end
  if <key (down arrow v) pressed?> then
    change y by ((0) - (speed))
  end
  if <touching color [#5c4033]?> then
    go to x: (-200) y: (0)
  end
end`,
  steps:["Make a 'speed' variable. Build the script on your player.","Compare it with 'when [right arrow] key pressed → change x by 4'. Which feels better?","Paint brown walls on the backdrop and set the touching colour with the eyedropper.","Improve the wall rule: instead of going back to the start, undo the last move (change x by the opposite amount) so the player just stops.","Try WASD as well as the arrow keys using 'or'."],
  challenge:"Add a dash: when A is pressed, speed becomes 10 for 0.3 seconds, then goes back to 4.",
  quiz:[
    { q:"Why is 'forever + if key pressed' better than 'when key pressed' for movement?", o:["It's smoother and has no delay","It uses fewer blocks","It's the only way","It makes the sprite bigger"], a:0, why:"It checks every frame, so movement is instant and smooth." },
    { q:"Which direction faces LEFT?", o:["90","0","-90","180"], a:2, why:"-90 is left, 90 is right." },
    { q:"Why use a 'speed' variable instead of typing 4?", o:["Variables are faster","So power-ups and levels can change the speed easily","Scratch needs it","No reason"], a:1, why:"Change one variable and all movement changes." }
  ] },

{ id:"i4", lvl:"Intermediate", icon:"🎨", title:"Costumes, animation and backdrops",
  learn:"I can draw or import costumes, animate a sprite and use a backdrop for each level.",
  game:"In Scratch, each level is usually a backdrop: 'Level 1' to 'Level 5'. Your pixel sprite from Stage 1 can be your player's costume.",
  explain:[
    "Costumes are different pictures of the same sprite. 'next costume' with a short wait makes animation (walking, flapping).",
    "Backdrops belong to the Stage. Draw one per level, plus 'Title', 'Win' and 'Game Over'. Name them clearly.",
    "Use the same exact colour for all walls/ground in every backdrop (e.g. brown #5c4033) and for all exits (yellow). Then one 'touching color' check works on every level.",
    "To use your Stage 1 drawing: click 'Download PNG for Scratch' under your sprite, then in Scratch: Choose a Sprite → Upload Sprite. Pixel art looks sharp in Bitmap mode."
  ],
  vocab:[["Costume","One picture a sprite can show"],["Backdrop","A background picture for the Stage"],["Animation","Quickly switching pictures to show movement"],["Bitmap / Vector","Pixel painting vs shapes that stay smooth when resized"]],
  code:`when green flag clicked
forever
  if <<key (right arrow v) pressed?> or <key (left arrow v) pressed?>> then
    next costume
    wait (0.1) seconds
  else
    switch costume to (stand v)
  end
end

when I receive [start level v]
switch backdrop to (join [Level ] (level))`,
  steps:["Give your player at least three costumes: stand, walk1, walk2 (duplicate a costume and move the legs).","Build the animation script and test it while walking.","Paint backdrops named exactly 'Level 1', 'Level 2', 'Level 3', 'Level 4', 'Level 5'. Keep the wall and exit colours the same in all of them.","Set 'level' to 3 and broadcast 'start level' to check the join trick shows 'Level 3'.","Upload your Stage 1 pixel sprite as a new costume."],
  challenge:"Add a 'hurt' costume that shows for 0.5 seconds when the player loses a life.",
  quiz:[
    { q:"In Scratch, what is the easiest way to show a different level?", o:["Make a new project","Switch to a different backdrop","Delete all sprites","Change the sprite's size"], a:1, why:"One backdrop per level, switched by a broadcast." },
    { q:"Why use the SAME wall colour on every level?", o:["It looks nice","One 'touching color' check then works on all levels","Scratch only allows one colour","It makes the game faster to load"], a:1, why:"Your collision code doesn't need changing for each level." },
    { q:"What does (join [Level ] (level)) give when level = 4?", o:["Level 4","4","Level","level4"], a:0, why:"It joins the text 'Level ' and the value 4." }
  ] },

{ id:"i5", lvl:"Intermediate", icon:"🪙", title:"Collision detection and collectibles",
  learn:"I can detect when sprites touch and use it to collect items and score points.",
  game:"Collectibles reward the player and guide them through each level like breadcrumbs.",
  explain:[
    "'touching (sprite)?' is true when two sprites overlap. 'touching color [ ]?' is true when the sprite touches that exact colour.",
    "A collectible should vanish (hide) as soon as it is collected, or the score keeps going up while you stand on it.",
    "Place collectibles for each level using 'when I receive [start level]' + 'go to x: y:' with different positions for each level (use 'if level = …').",
    "Give every collection feedback: a sound, +1 on the score, maybe a little effect."
  ],
  vocab:[["Collision detection","Checking if two things touch"],["Collectible","An item the player picks up for points or power"],["Feedback","How the game tells the player something happened"]],
  code:`when I receive [start level v]
show
if <(level) = (1)> then
  go to x: (0) y: (-100)
else
  go to x: (pick random (-200) to (200)) y: (pick random (-140) to (140))
end
wait until <touching (Player v)?>
change [score v] by (1)
start sound (Coin v)
hide`,
  steps:["Make a 'Coin' sprite (draw a yellow circle).","Build the script. Your stage must broadcast 'start level' (see Events and broadcasts).","Test: the coin should vanish and give exactly +1.","Duplicate the coin three times and give each a different position for Level 1.","Add a sound: Sound tab → Choose a Sound → 'Coin' or any short sound."],
  challenge:"Make the level end only when ALL coins are collected: count collected coins in a variable and check it before the door opens.",
  quiz:[
    { q:"Why must a coin hide after it's collected?", o:["So it can't add points again and again","To save memory","Scratch needs it","To change the level"], a:0, why:"Otherwise 'touching' stays true and the score keeps rising." },
    { q:"Which block checks if the player touches lava painted on the backdrop?", o:["touching (Lava v)?","touching color [lava colour]?","key (lava) pressed?","distance to Lava"], a:1, why:"Things painted on a backdrop are colours, not sprites." },
    { q:"What is good feedback when collecting a coin?", o:["Nothing","A sound and the score going up","The game ending","The player disappearing"], a:1, why:"Players need to see and hear that something happened." }
  ] },

{ id:"i6", lvl:"Intermediate", icon:"❤", title:"Lives, health and game over",
  learn:"I can use a lives variable, protect the player for a moment after a hit, and end the game properly.",
  game:"Losing must be clear and fair: the player should know why they lost a life and get a moment to recover.",
  explain:[
    "Set lives at the very start (not at the start of each level, or players never run out).",
    "After a hit: take a life, play a sound, send the player back to the level start, and make them see-through (ghost effect) for a second so they can't lose two lives at once. This is called 'invincibility frames'.",
    "When lives are below 1, broadcast 'game over'. A 'Game Over' backdrop should say what happened and how to play again.",
    "Use 'stop [this script]' or 'stop [all]' carefully: 'stop all' ends everything, including music."
  ],
  vocab:[["Lives","How many mistakes the player can make"],["Health","Like lives, but damage can be different sizes"],["Invincibility","A short time when the player can't be hurt"],["Game state","Which part of the game we're in: title, playing, game over"]],
  code:`when green flag clicked
set [lives v] to (3)
forever
  if <<touching (Enemy v)?> or <touching color [#ff2121]?>> then
    change [lives v] by (-1)
    start sound (Ouch v)
    go to x: (-200) y: (-120)
    set [ghost v] effect to (60)
    wait (1) seconds
    clear graphic effects
  end
  if <(lives) < (1)> then
    broadcast (game over v)
    stop [this script v]
  end
end

when I receive [game over v]
hide`,
  steps:["Build the script on your player. Add an 'Enemy' sprite and red lava on the backdrop.","Test: one touch should take exactly one life.","On the Stage: 'when I receive [game over v]' → switch backdrop to 'Game Over'.","Make the enemies hide on 'game over' too.","Play until you lose. Is it clear WHY you lost each life?"],
  challenge:"Change lives to a health bar: health starts at 100, enemies take 25, lava takes 50. Show it with a variable slider or a bar sprite with costumes.",
  quiz:[
    { q:"Where should 'set [lives v] to (3)' go?", o:["At the start of each level","Once, when the green flag is clicked","In a forever loop","Nowhere"], a:1, why:"Set it once per game, or lives refill every level." },
    { q:"Why make the player see-through for 1 second after a hit?", o:["It looks cool","To stop them losing several lives at once and show they're safe","To hide them","To win"], a:1, why:"A short protection makes losing fair." },
    { q:"What should happen when lives are below 1?", o:["Nothing","Broadcast 'game over' and show a game over screen","Add 3 lives","Go to Level 5"], a:1, why:"The game needs a clear ending." }
  ] },

{ id:"i7", lvl:"Intermediate", icon:"⏱", title:"Timers and difficulty",
  learn:"I can make a countdown timer and use variables to make each level harder.",
  game:"Your five levels must get harder. Timers and difficulty variables (enemy speed, time limit) let you do that with one set of code.",
  explain:[
    "A countdown: set 'time left' to 60, then repeat until it reaches 0: wait 1 second, change by -1. At 0, the player loses (or the level ends).",
    "Because 'when I receive [start level]' restarts its script, the timer resets every time a new level starts.",
    "Difficulty variables: 'enemy speed' = level + 1, 'time left' = 70 − (level × 10). One formula makes every level harder automatically.",
    "Hard is not the same as fun. Each level should be harder but FAIR: the player should think 'I can do that next time'."
  ],
  vocab:[["Countdown","A timer that counts down to zero"],["Difficulty curve","How quickly a game gets harder"],["Formula","A calculation, e.g. 70 − level × 10"]],
  code:`when I receive [start level v]
set [time left v] to ((70) - ((level) * (10)))
set [enemy speed v] to ((level) + (1))
repeat until <(time left) = (0)>
  wait (1) seconds
  change [time left v] by (-1)
end
broadcast (game over v)`,
  steps:["Make 'time left' and 'enemy speed' variables (for all sprites). Put the script on the Stage.","Change your enemy's 'move' block to use (enemy speed).","Work out the time limit for levels 1 to 5 with the formula. Are they fair? Change the numbers if not.","Show the 'time left' watcher on the Stage in large readout (right-click it).","Test Level 1 and Level 5. Is Level 5 clearly harder?"],
  challenge:"Give a time bonus: when a level is completed, add (time left × 10) to the score before the next level starts.",
  quiz:[
    { q:"When level = 3, what is 70 − (level × 10)?", o:["40","60","37","10"], a:0, why:"3 × 10 = 30, and 70 − 30 = 40." },
    { q:"Why use a difficulty formula instead of separate code per level?", o:["It's shorter and changes every level automatically","Scratch requires it","It makes the game easier","It removes the timer"], a:0, why:"One formula, five levels." },
    { q:"What makes a good difficulty curve?", o:["Level 1 is the hardest","Every level is impossible","Each level is a bit harder but still fair","All levels are the same"], a:2, why:"Players should feel challenged, not cheated." }
  ] },

{ id:"i8", lvl:"Intermediate", icon:"🔊", title:"Sound, music and feedback",
  learn:"I can add sound effects, music and visual effects that tell the player what is happening.",
  game:"Feedback makes a game feel alive: every collect, hit, level-up and win should have a sound or effect.",
  explain:[
    "'start sound' plays and carries on straight away. 'play sound until done' waits for the end: use it for music loops in their own script.",
    "Put background music on the Stage in a 'forever' loop so it never interrupts the game code.",
    "Graphic effects: 'color' changes colour, 'ghost' makes see-through, 'brightness' flashes, 'pixelate' and 'whirl' are fun for teleporting.",
    "Keep sounds short and not too loud. Check your audience: younger players like cheerful sounds."
  ],
  vocab:[["Sound effect","A short sound for one event"],["Music loop","Background music that repeats"],["Graphic effect","A visual change: colour, ghost, brightness…"]],
  code:`when green flag clicked
forever
  play sound (Video Game 1 v) until done
end

when I receive [level complete v]
start sound (Win v)
repeat (5)
  change [color v] effect by (25)
  wait (0.05) seconds
end
clear graphic effects`,
  steps:["Add music to the Stage: Sounds tab → Choose a Sound → Loops.","Give the player three sounds: collect, hurt, jump.","Use the colour flash when a level is completed.","Use 'set volume to (50) %' if a sound is too loud.","Ask a partner to play with their eyes closed for 20 seconds: can they tell what's happening from the sounds?"],
  challenge:"Change the music for each level: Levels 1–2 calm, 3–4 faster, Level 5 boss music.",
  quiz:[
    { q:"Which block lets the code carry on while the sound plays?", o:["start sound","play sound until done","stop all sounds","wait"], a:0, why:"'start sound' doesn't wait." },
    { q:"Where is the best place for background music?", o:["Inside the player's movement loop","In its own forever loop on the Stage","Nowhere","Inside the coin script"], a:1, why:"Music in its own script never slows the game code." },
    { q:"Which effect makes a sprite see-through?", o:["color","ghost","whirl","mosaic"], a:1, why:"ghost 0 = solid, 100 = invisible." }
  ] },

/* ---------------- ADVANCED ---------------- */
{ id:"a1", lvl:"Advanced", icon:"🌍", title:"Gravity and platformer physics",
  learn:"I can simulate gravity and jumping with a velocity variable, and stop the player falling through the ground.",
  game:"Platformers are the most popular genre for this unit. This is the engine your platformer levels sit on.",
  explain:[
    "Velocity is speed in a direction. A 'y speed' variable stores how fast the player moves up (+) or down (−).",
    "Gravity: every frame, change y speed by −1, then change y by y speed. The player falls faster and faster, like real life.",
    "Landing: if the player is touching the ground colour, move them up until they're not touching it, and set y speed to 0.",
    "Jumping: only when on the ground (otherwise players fly). Set y speed to 12 when up is pressed while touching the ground."
  ],
  vocab:[["Velocity","Speed with a direction"],["Gravity","A force that keeps pulling the player down"],["Physics engine","Code that makes movement feel real"]],
  code:`when green flag clicked
set [y speed v] to (0)
go to x: (-200) y: (0)
forever
  if <key (right arrow v) pressed?> then
    change x by (4)
  end
  if <key (left arrow v) pressed?> then
    change x by (-4)
  end
  change [y speed v] by (-1)
  change y by (y speed)
  if <touching color [#5c4033]?> then
    repeat until <not <touching color [#5c4033]?>>
      change y by (1)
    end
    set [y speed v] to (0)
    if <key (up arrow v) pressed?> then
      set [y speed v] to (12)
    end
  end
end`,
  steps:["Paint a brown floor and two brown platforms on a backdrop. Use exactly the same brown everywhere.","Build the script on your player and test jumping onto both platforms.","Change gravity (−1) to −2 and jump (12) to 15. How does it feel? Choose values that suit your game.","Add a 'fell off the world' rule: if y position < −170, lose a life.","Write the gravity and jump values in your diary and why you chose them."],
  challenge:"Stop the player walking through the side of a platform: after changing x, if touching the ground colour, undo the x change.",
  quiz:[
    { q:"What does 'change [y speed v] by (-1)' every frame simulate?", o:["Wind","Gravity pulling down","A jump","Friction"], a:1, why:"Speed downwards grows each frame, like falling." },
    { q:"Why only jump when touching the ground?", o:["To stop the player jumping in mid-air forever","Scratch needs it","To make the game faster","No reason"], a:0, why:"Otherwise the player can fly by holding up." },
    { q:"Why 'repeat until not touching' after landing?", o:["To push the player out of the floor so they don't sink","To make them jump","To lose a life","To change level"], a:0, why:"It moves the player up just enough to stand on top." }
  ] },

{ id:"a2", lvl:"Advanced", icon:"👯", title:"Clones",
  learn:"I can create, control and delete clones to make many enemies, coins or bullets from one sprite.",
  game:"Without clones, 20 coins means 20 sprites. With clones, it's one sprite and one script. Shooters and runners need clones.",
  explain:[
    "'create clone of (myself)' makes a copy of the sprite. The clone runs any script that starts with 'when I start as a clone'.",
    "Hide the original (the 'parent') and only show clones, so the parent never gets in the way.",
    "ALWAYS delete clones when they're finished (off screen, collected, destroyed). Scratch allows about 300 clones; too many makes the game freeze.",
    "Each clone can have its own position, direction and costume, and its own copy of 'For this sprite only' variables."
  ],
  vocab:[["Clone","A copy of a sprite made while the game runs"],["Parent","The original sprite that makes clones"],["Spawn","Create an object during the game"]],
  code:`when I receive [start level v]
hide
repeat (10)
  create clone of (myself v)
  wait (pick random (1) to (3)) seconds
end

when I start as a clone
go to x: (240) y: (pick random (-150) to (150))
show
repeat until <(x position) < (-230)>
  change x by ((0) - (enemy speed))
  if <touching (Player v)?> then
    delete this clone
  end
end
delete this clone

when I receive [game over v]
delete this clone`,
  steps:["Make a 'Rock' sprite. Build all three scripts.","Test: rocks should fly in from the right at random heights.","Show the clone count: add a 'rocks' variable, change by 1 when a clone starts and by −1 before every 'delete this clone'.","Remove the final 'delete this clone' and watch what happens to the count. Put it back!","Use clones for coins: one coin sprite that makes 8 clones in different places."],
  challenge:"Make 'enemy speed' and the number of clones depend on the level, so Level 5 has more, faster rocks.",
  quiz:[
    { q:"Which hat block runs in a clone when it's made?", o:["when green flag clicked","when I start as a clone","when this sprite clicked","when I receive"], a:1, why:"Clone scripts start with 'when I start as a clone'." },
    { q:"Why must you delete clones you don't need?", o:["To save points","Too many clones slow down or freeze the game","Clones are illegal","They change colour"], a:1, why:"Scratch has a limit of around 300 clones." },
    { q:"Why hide the parent sprite?", o:["So only the clones are seen and can be hit","It is required","To make it faster","To delete it"], a:0, why:"The parent is a factory, not a game object." }
  ] },

{ id:"a3", lvl:"Advanced", icon:"🧱", title:"My Blocks (custom blocks and functions)",
  learn:"I can make my own blocks with inputs to avoid repeating code.",
  game:"With five levels you'll repeat 'reset the player', 'place enemies' and 'show level title' a lot. One My Block, used everywhere.",
  explain:[
    "A My Block is Scratch's version of a function: a named set of blocks you can use again and again.",
    "Make one in My Blocks → Make a Block. Give it a clear name, add inputs (like 'x' and 'y' or 'level number').",
    "The 'define' block holds the code. Drag the input (pink oval) from the define block into the code inside it.",
    "Tick 'Run without screen refresh' for blocks that must happen instantly (like resetting the level), but NOT for blocks with waits or animation."
  ],
  vocab:[["Function","A named block of code that can be reused"],["Parameter / input","A value you give the block when you use it"],["Define","Where the block's code is written"]],
  code:`define reset player at x: (start x) y: (start y)
go to x: (start x) y: (start y)
set [y speed v] to (0)
point in direction (90)
clear graphic effects
show

when I receive [start level v]
if <(level) = (1)> then
  reset player at x: (-200) y: (-120) :: custom
else
  reset player at x: (-210) y: (100) :: custom
end`,
  steps:["My Blocks → Make a Block. Type 'reset player at x:', click 'Add an input' → 'start x', type 'y:', add input 'start y'.","Build the define script and the 'start level' script.","Use your block in at least two places (level start AND losing a life).","Give each of your five levels its own start position with 'if … else'.","Explain in your diary why the My Block makes your code better."],
  challenge:"Make a My Block 'show title (text)' that shows 'Level 3: The Volcano' in big text for 2 seconds at the start of each level.",
  quiz:[
    { q:"What is a My Block most like?", o:["A variable","A function you can reuse","A sound","A backdrop"], a:1, why:"It's Scratch's way of making functions." },
    { q:"What are inputs (parameters) for?", o:["To give the block different values each time","To delete it","To colour it","To make a sound"], a:0, why:"Same block, different values: x and y, level number…" },
    { q:"When should you NOT tick 'run without screen refresh'?", o:["When the block has waits or animation","Always","Never","When it moves a sprite"], a:0, why:"Without refresh, you won't see animation and waits can freeze it." }
  ] },

{ id:"a4", lvl:"Advanced", icon:"📋", title:"Lists",
  learn:"I can store many values in a list and look items up by number.",
  game:"Store data for each level in lists: the time limit for Levels 1–5, enemy counts, level names. Then 'item (level) of list' gives the right one.",
  explain:[
    "A list stores many values in order. Item 1, item 2, item 3… Make one in Variables → Make a List.",
    "'add [thing] to [list]' puts a value at the end. 'delete all of [list]' empties it. Set lists up at the start of the game.",
    "'item (level) of [time limits]' gets the value for the current level. One list replaces five 'if level = …' blocks.",
    "Lists are also great for high scores: add the score at the end of every game."
  ],
  vocab:[["List / array","A collection of values in order"],["Index","The position number of an item"],["Data","Information the program stores and uses"]],
  code:`when green flag clicked
delete all of [time limits v]
add (60) to [time limits v]
add (55) to [time limits v]
add (50) to [time limits v]
add (45) to [time limits v]
add (40) to [time limits v]
delete all of [level names v]
add [The Meadow] to [level names v]
add [The Caves] to [level names v]
add [The Bridge] to [level names v]
add [The Volcano] to [level names v]
add [The Dragon's Lair] to [level names v]

when I receive [start level v]
set [time left v] to (item (level) of [time limits v])
say (join [Level ] (join (level) (join [: ] (item (level) of [level names v])))) for (2) seconds`,
  steps:["Make two lists: 'time limits' and 'level names'.","Build the setup script on the Stage with YOUR level names from Stage 2.","Use 'item (level) of' at the start of each level.","Add a third list 'enemy count' and use it to decide how many clones to make.","Untick the lists so they don't cover your game."],
  challenge:"Make a 'high scores' list that keeps the best 5 scores (add the score at game over; use 'length of' to check how many there are).",
  quiz:[
    { q:"If time limits = [60, 55, 50, 45, 40] and level = 4, what is item (level)?", o:["4","45","50","40"], a:1, why:"Item 4 is the fourth value: 45." },
    { q:"Why 'delete all of' the list when the game starts?", o:["Otherwise items from the last game pile up","To save memory","Scratch needs it","To hide it"], a:0, why:"Lists keep their items between runs." },
    { q:"What is one big advantage of lists for a 5-level game?", o:["They play music","One lookup replaces lots of 'if level =' blocks","They make sprites","They are invisible"], a:1, why:"The data for every level is in one place." }
  ] },

{ id:"a5", lvl:"Advanced", icon:"🗺", title:"Building a multi-level game engine (5+ levels)",
  learn:"I can use a level variable, broadcasts and backdrops so my game moves through five or more levels and ends with a win.",
  game:"This is the heart of your project. Build it with simple test levels FIRST, then make each level look good.",
  explain:[
    "The engine has four parts: (1) a 'level' variable, (2) a 'start level' message every sprite listens to, (3) a backdrop per level, (4) an exit that adds 1 to level.",
    "On 'start level' each sprite asks 'what level is it?' and gets ready: shows or hides, moves to its start, changes speed.",
    "When level goes past your last level, broadcast 'you win' instead of starting a new level.",
    "Build order: make all five levels work with plain rectangles and a yellow exit, test you can play from Level 1 to the win screen, THEN add detail."
  ],
  vocab:[["Game engine","The code that runs the game's rules and levels"],["Level variable","Remembers which level the player is on"],["Win condition","What the player must do to win the whole game"]],
  code:`when green flag clicked
set [level v] to (1)
set [score v] to (0)
set [lives v] to (3)
broadcast (start level v)

when I receive [start level v]
if <(level) > (5)> then
  switch backdrop to (You Win v)
  broadcast (you win v)
else
  switch backdrop to (join [Level ] (level))
end

when I receive [start level v]
go to x: (-200) y: (-120)
wait until <touching color [#fff609]?>
start sound (Win v)
change [level v] by (1)
broadcast (start level v)

when I receive [start level v]
if <(level) = (3)> then
  show
  go to x: (100) y: (-120)
else
  hide
end`,
  steps:["Paint 7 backdrops: Level 1 to Level 5, You Win, Game Over. Every level has a yellow (#fff609) exit.","Script 1 and 2 go on the Stage. Script 3 goes on the player. Script 4 goes on an enemy that only appears on Level 3.","Play from Level 1 to the win screen without stopping. Fix anything that breaks.","For each enemy and item, decide which levels it appears on (use your Stage 2 designs).","Change '5' if you build more than five levels."],
  challenge:"Add a 'Level complete!' message with the score between levels, and save the player's progress so pressing R restarts the CURRENT level, not the whole game.",
  quiz:[
    { q:"What happens when the player touches the exit?", o:["level goes up by 1 and 'start level' is broadcast","The game ends","Lives reset","Nothing"], a:0, why:"Every sprite then sets itself up for the new level." },
    { q:"How does the game know the player has won?", o:["level is more than the number of levels","score is 0","lives are 3","time is 60"], a:0, why:"After the last level, level becomes 6 (for 5 levels)." },
    { q:"What's the best build order?", o:["Make Level 1 perfect, then start Level 2","Make all levels playable with simple shapes first, then add detail","Draw everything first, code last","Code the win screen first"], a:1, why:"A playable game early means you always have something to test and submit." }
  ] },

{ id:"a6", lvl:"Advanced", icon:"👾", title:"Enemy AI: patrol, chase and shoot",
  learn:"I can program enemies that patrol, chase the player and fire projectiles.",
  game:"Different enemy behaviours are the easiest way to make each level feel new: Level 2 patrols, Level 3 chases, Level 4 shoots.",
  explain:[
    "Patrol: move a set number of steps, turn round, repeat. Predictable, so it's good for early levels.",
    "Chase: 'point towards (Player)' then 'move'. Keep the speed lower than the player's, or it's impossible to escape.",
    "Chase only when close: use 'distance to (Player)' < 150, so enemies 'notice' you.",
    "Shooting: the enemy makes a clone of a bullet sprite every few seconds. The bullet clone moves until it touches the edge, then deletes itself."
  ],
  vocab:[["AI (artificial intelligence)","Rules that make a character seem to think"],["Patrol","Move back and forth on a set path"],["Projectile","Something fired that moves on its own"]],
  code:`when I receive [start level v]
set rotation style [left-right v]
point in direction (90)
forever
  repeat (50)
    move (2) steps
  end
  turn right (180) degrees
end

when I receive [start level v]
forever
  if <(distance to (Player v)) < (150)> then
    point towards (Player v)
    move (1.5) steps
  end
end

when I start as a clone
go to (Turret v)
point towards (Player v)
show
repeat until <touching (edge v)?>
  move (6) steps
end
delete this clone`,
  steps:["Make three enemies: a patroller, a chaser and a turret.","The turret runs 'forever: wait 2 seconds, create clone of (Bullet v)'. Hide the original bullet.","The player loses a life when touching any of them (put them in one check with 'or').","Test each enemy on its own level. Is each one fair?","Write in your diary which levels use which behaviour and why."],
  challenge:"Make the chaser give up and go home when the player is far away (distance > 250).",
  quiz:[
    { q:"Which block makes an enemy face the player?", o:["point in direction (90)","point towards (Player v)","turn right (15) degrees","go to (random position v)"], a:1, why:"It aims the sprite at the player." },
    { q:"Why should a chaser be slower than the player?", o:["So the player can escape and the game is fair","Scratch can't do fast","To save clones","No reason"], a:0, why:"An enemy you can never escape isn't fun." },
    { q:"What makes an enemy only chase when you're near?", o:["if distance to Player < 150","forever move","repeat 10","wait 1"], a:0, why:"Distance checks let enemies 'notice' the player." }
  ] },

{ id:"a7", lvl:"Advanced", icon:"📜", title:"Scrolling worlds",
  learn:"I can make a level bigger than the Stage by scrolling the world instead of the player.",
  game:"Optional for side-scrollers. A scrolling level feels like a journey, but it's harder to build: try it after your five levels work.",
  explain:[
    "In a scrolling game the player stays near the middle; the WORLD moves the other way.",
    "A 'scroll x' variable stores how far the world has moved. Right arrow = scroll x goes down.",
    "Each part of the ground is a costume of one 'Ground' sprite, 480 pixels wide. Clone it for each section; each clone sets x to scroll x + 480 × its section number.",
    "Enemies and coins also use scroll x: their x = scroll x + their own world position."
  ],
  vocab:[["Scrolling","Moving the background so the world looks bigger"],["World position","Where something is in the whole level, not on the screen"],["Local variable","'For this sprite only': each clone has its own copy"]],
  code:`when green flag clicked
set [scroll x v] to (0)
forever
  if <key (right arrow v) pressed?> then
    change [scroll x v] by (-5)
  end
  if <key (left arrow v) pressed?> then
    change [scroll x v] by (5)
  end
end

when green flag clicked
set [section v] to (0)
repeat (3)
  create clone of (myself v)
  change [section v] by (1)
end
hide

when I start as a clone
switch costume to ((section) + (1))
show
forever
  set x to ((scroll x) + ((480) * (section)))
end`,
  steps:["Make a 'Ground' sprite with 3 costumes, each 480 wide, that join up at the edges.","Make 'section' a 'For this sprite only' variable, so every clone remembers its own section.","Build the scripts. The player stays in the middle and only moves up and down.","Add a coin with a world position: set x to (scroll x) + 700.","Stop the scroll at the start and end of the level with 'if' checks."],
  challenge:"Add parallax: a far-away hills sprite that moves at half the speed (scroll x / 2).",
  quiz:[
    { q:"In a scrolling game, what moves when you press right?", o:["The player only","The world moves left","Nothing","The Stage size"], a:1, why:"The world moves the opposite way so the player seems to travel." },
    { q:"Why must 'section' be 'For this sprite only'?", o:["So each clone keeps its own section number","To make it global","To hide it","It doesn't matter"], a:0, why:"Global variables are shared, so every clone would get the same value." },
    { q:"When should you add scrolling?", o:["Before anything else","After your five levels already work","Never","Instead of levels"], a:1, why:"It's an extension, not a must." }
  ] },

{ id:"a8", lvl:"Advanced", icon:"🏁", title:"Game states: title, instructions, pause, win and game over",
  learn:"I can control which screen the game is on with a 'state' variable and buttons.",
  game:"A finished game has a title screen, instructions, a way to win, a way to lose, and a way to play again.",
  explain:[
    "A 'state' variable remembers what the game is doing: 'title', 'playing', 'paused', 'won', 'over'.",
    "Player controls and timers should only work when state = 'playing'. Put that check around your movement code.",
    "Buttons are sprites: 'when this sprite clicked' → broadcast a message. Hide buttons when they're not needed.",
    "Instructions should fit on one screen: goal, controls, one tip. Players don't read long text."
  ],
  vocab:[["Game state","The current mode of the game"],["Menu","A screen with choices"],["User interface (UI)","Everything the player clicks or reads"]],
  code:`when green flag clicked
set [state v] to [title]
switch backdrop to (Title v)

when this sprite clicked
hide
set [state v] to [playing]
set [level v] to (1)
broadcast (start level v)

when [p v] key pressed
if <(state) = [playing]> then
  set [state v] to [paused]
  say [Paused: press P]
else
  if <(state) = [paused]> then
    set [state v] to [playing]
    say []
  end
end

when I receive [you win v]
set [state v] to [won]
say (join [You win! Final score: ] (score))`,
  steps:["Make a 'Start' button sprite and a 'How to play' button.","Draw Title and Instructions backdrops. The instructions button switches to the Instructions backdrop.","Wrap your player's movement in 'if <(state) = [playing]> then'.","Make P pause and unpause.","On the You Win and Game Over screens, show 'Press R to play again'."],
  challenge:"Show the final score AND the time taken on the win screen, and a different message if the player kept all 3 lives.",
  quiz:[
    { q:"Why check 'state = playing' before moving the player?", o:["So the player can't move on the title or game over screen","To make it faster","It's required","To change level"], a:0, why:"Controls should only work while playing." },
    { q:"What should instructions include?", o:["The whole story","Goal, controls and one tip","All the code","Nothing"], a:1, why:"Short and clear: players skip long text." },
    { q:"How does a button work in Scratch?", o:["It's a sprite with 'when this sprite clicked'","It's a variable","It's a sound","It's a list"], a:0, why:"Any sprite can be a button." }
  ] },

{ id:"a9", lvl:"Advanced", icon:"🐞", title:"Debugging and testing like a developer",
  learn:"I can test my game systematically, record results and fix bugs one at a time.",
  game:"Your test log is assessed (Criterion C). Good testing also means your teacher's game doesn't crash on Level 4!",
  explain:[
    "Normal test: what usually happens (collect a coin). Boundary test: the edges (exactly 0 lives, last second of the timer). Erroneous test: something unexpected (pressing two keys at once, walking off the edge).",
    "Show variables while testing (tick their watchers). Add 'say' blocks to see if a script runs, then remove them.",
    "Test levels on their own: make a 'level select' cheat (press 1–5 to set level and broadcast start level). Remove or hide it before you share.",
    "Write every test in the log: what you tested, expected, actual, pass/fail, the fix, and re-test after fixing."
  ],
  vocab:[["Normal / boundary / erroneous test","Typical, edge-case and unexpected inputs"],["Test log","A record of tests and results"],["Regression","An old bug coming back after a change"]],
  code:`when [1 v] key pressed
set [level v] to (1)
broadcast (start level v)

when [5 v] key pressed
set [level v] to (5)
broadcast (start level v)

when green flag clicked
forever
  if <(lives) < (0)> then
    say [BUG: lives below zero!]
  end
end`,
  steps:["Add level-select keys 1 to 5 so you can test any level quickly.","Write 3 normal, 2 boundary and 1 erroneous test for your game in your test log.","Run them. Record what ACTUALLY happened, even if it failed.","Fix one bug at a time. Re-test it and mark it 'Fixed, re-tested ✓'.","After fixing, re-run your older tests too (catch regressions)."],
  challenge:"Ask a partner to try to break your game in 3 minutes. Log every bug they find.",
  quiz:[
    { q:"Testing what happens at exactly 0 lives is a…", o:["normal test","boundary test","erroneous test","not a test"], a:1, why:"It tests the edge of a range." },
    { q:"Why add level-select keys while developing?", o:["To test any level quickly without playing them all","To cheat in class","Scratch needs them","To make it harder"], a:0, why:"Saves time; hide them before sharing." },
    { q:"What should you do after fixing a bug?", o:["Nothing","Re-test it and record the result","Delete the test log","Start a new project"], a:1, why:"A fix isn't finished until it's re-tested." }
  ] },

{ id:"a10", lvl:"Advanced", icon:"🚀", title:"Polish, sharing and credits",
  learn:"I can polish my game, share it safely and credit anything I reused.",
  game:"Your teacher and your playtesters need your share link. Credits keep your work honest (academic integrity).",
  explain:[
    "Polish: title screen, clear instructions, sound for every event, smooth animation, consistent art, no stray test blocks or watchers.",
    "Share: click 'Share' at the top of the editor, fill in 'Instructions' and 'Notes and Credits', then copy the address from the address bar (scratch.mit.edu/projects/…).",
    "No Scratch account? File → Save to your computer (.sb3), upload it to your OneDrive and paste that share link instead.",
    "Credits: name anyone whose sprites, sounds or code you used (remixes too). Never share personal information in your project or comments."
  ],
  vocab:[["Polish","Small improvements that make a game feel finished"],["Credit","Saying where something came from"],["Remix","A copy of someone else's project that you change"]],
  code:`when green flag clicked
hide variable [section v]
hide list [time limits v]
hide list [level names v]
show variable [score v]
show variable [lives v]
show variable [time left v]`,
  steps:["Remove debugging 'say' blocks and level-select cheats (or hide them behind a secret key).","Hide watchers the player doesn't need; show score, lives and time.","Click Share. In Instructions write the goal and controls. In Notes and Credits name what you reused.","Copy the project address and paste it into Stage 3 of your workbook.","Open the link in a private window to check it plays for someone else."],
  challenge:"Make a cover image: set the first costume/backdrop to an exciting title screen so the project thumbnail looks great.",
  quiz:[
    { q:"Where do you write who made the sounds you used?", o:["In a comment on someone else's project","In 'Notes and Credits' when sharing","Nowhere","In the game title"], a:1, why:"Crediting is part of academic honesty." },
    { q:"Which link should you paste into your workbook?", o:["scratch.mit.edu/projects/123456789","scratch.mit.edu","Your email","A picture of the game"], a:0, why:"The project address lets your teacher play it." },
    { q:"What should you remove before sharing?", o:["The title screen","Debug messages and cheat keys","The score","The music"], a:1, why:"Players shouldn't see your testing tools." }
  ] },

{ id:"a11", lvl:"Advanced", icon:"⭐", title:"Power-ups, keys and locked doors",
  learn:"I can make temporary power-ups and a key-and-door system using variables.",
  game:"A key that unlocks the exit is a perfect 'new thing' for Level 3 or 4. A power-up makes the player feel strong for a few seconds.",
  explain:[
    "A key needs a variable, 'has key', set to 'no' at the start of each level and 'yes' when the key is collected.",
    "The exit only works when 'has key' = 'yes': join the two conditions with 'and'.",
    "A timed power-up changes a variable (speed, invincible), waits, then changes it back. Show it: a colour effect or a different costume.",
    "Power-ups should be rare and placed where the player has to take a small risk to get them."
  ],
  vocab:[["Flag variable","A yes/no variable that remembers if something has happened"],["Temporary effect","A change that ends after a time"]],
  code:`when I receive [start level v]
set [has key v] to [no]
show
wait until <touching (Player v)?>
set [has key v] to [yes]
start sound (Collect v)
hide

when I receive [start level v]
wait until <<touching color [#fff609]?> and <(has key) = [yes]>>
change [level v] by (1)
broadcast (start level v)

when I receive [power up v]
set [speed v] to (8)
set [color v] effect to (50)
wait (5) seconds
set [speed v] to (4)
clear graphic effects`,
  steps:["Make a 'Key' sprite (script 1). Only show it on the levels that need it.","Change your player's exit script to script 2 for those levels.","Make the door say 'Locked!' if the player touches it without the key.","Make a 'Star' sprite that broadcasts 'power up' when touched, then hides.","Test: does the power-up wear off after 5 seconds?"],
  challenge:"Make a shield power-up: for 5 seconds enemies can't take lives (use an 'invincible' variable in your lives check).",
  quiz:[
    { q:"Why set 'has key' to 'no' at the start of every level?", o:["So the key from the last level doesn't open this door","To make the player faster","To hide the key","No reason"], a:0, why:"Each level needs its own key." },
    { q:"Which condition opens a locked exit?", o:["touching exit","touching exit AND has key = yes","has key = no","score > 10"], a:1, why:"Both must be true." },
    { q:"How does a power-up wear off?", o:["Wait, then set the variable back","Delete the player","It never does","Stop all"], a:0, why:"Change, wait, change back." }
  ] },

{ id:"a12", lvl:"Advanced", icon:"👹", title:"Boss battles and the final level",
  learn:"I can build a boss with health that is defeated by the player's projectiles.",
  game:"Level 5 should be the big finale. A boss tests everything the player has learned in Levels 1–4.",
  explain:[
    "A boss is an enemy with more health and a pattern: move, attack, rest. Resting moments give the player a chance to fight back.",
    "Boss health is a variable. Each hit from the player's projectile takes 1. At 0, broadcast 'you win' (or 'boss defeated').",
    "Show the health: a variable watcher, or a health bar sprite with 10 costumes (switch costume to boss health).",
    "Make the boss faster when its health is low: if boss health < 4, change pattern. Players love a final phase."
  ],
  vocab:[["Boss","A strong final enemy"],["Attack pattern","The repeated moves a boss makes"],["Phase","A stage of the boss fight where its behaviour changes"]],
  code:`when I receive [start level v]
if <(level) = (5)> then
  set [boss health v] to (10)
  go to x: (150) y: (100)
  show
  repeat until <(boss health) < (1)>
    glide (1) secs to x: (pick random (-150) to (150)) y: (100)
    create clone of (Fireball v)
    if <(boss health) < (4)> then
      set [color v] effect to (60)
    end
  end
  hide
  broadcast (you win v)
else
  hide
end

when I receive [hit boss v]
change [boss health v] by (-1)
start sound (Ouch v)`,
  steps:["Make a 'Boss' sprite and a 'Fireball' bullet (like the turret bullet).","Your player's laser clone broadcasts 'hit boss' and deletes itself when it touches the Boss.","Show 'boss health' on screen during Level 5 only.","Play the boss fight 3 times. Too easy? Too hard? Change one number at a time.","Make sure Level 5 is the ONLY place the boss appears."],
  challenge:"Add a second phase: below 4 health the boss glides faster (0.6 secs) and fires two fireballs.",
  quiz:[
    { q:"What happens when boss health is below 1?", o:["The boss hides and 'you win' is broadcast","The boss gets more health","The game restarts","Nothing"], a:0, why:"The loop ends and the win happens." },
    { q:"Why should a boss have resting moments?", o:["So the player has a fair chance to attack","To save memory","Scratch needs them","To end the game"], a:0, why:"Patterns with gaps are fair and fun." },
    { q:"Which level should the boss appear on in a 5-level game?", o:["Level 1","The final level","Every level","The title screen"], a:1, why:"It's the finale that tests everything." }
  ] }
];

/* Order for the course map and "next lesson" */
const ORDER = ["b1","b2","b3","b4","b5","b6","i1","i2","i3","i4","i5","i6","i7","i8","a1","a2","a3","a4","a5","a6","a11","a12","a8","a9","a10","a7"];
const BYID = {}; LESSONS.forEach(l => BYID[l.id] = l);

/* ---------- Scratch versions of the toolkit recipes (same tags as the MakeCode toolkit) ---------- */
const TOOLKIT = [
  { t:"Smooth arrow-key movement", tags:["top-down","maze","all"], lesson:"i3", why:"The player moves while a key is held, with no delay. Uses a speed variable so power-ups can change it.",
    code:BYID.i3.code, bug:"Jerky movement? You used 'when key pressed' instead of forever + if." },
  { t:"Platformer gravity and jump", tags:["platformer"], lesson:"a1", why:"Gravity pulls down, the ground stops you, and you can only jump from the ground.",
    code:BYID.a1.code, bug:"Sinking into the floor? Use exactly the same ground colour on every backdrop." },
  { t:"Collect coins", tags:["all"], lesson:"i5", why:"+1 score, a sound, and the coin vanishes.", code:BYID.i5.code, bug:"Score shoots up? The coin didn't hide." },
  { t:"Lose a life (enemies and lava)", tags:["all"], lesson:"i6", why:"One life per hit, a second of safety, back to the start, game over at 0.", code:BYID.i6.code, bug:"All lives gone at once? Move the player away or add the ghost wait." },
  { t:"Five-level engine", tags:["all","platformer","top-down","maze"], lesson:"a5", why:"Level variable + 'start level' message + one backdrop per level + yellow exit. The heart of your game.", code:BYID.a5.code, bug:"Skipping levels? The player is still on the exit: move them to the start before broadcasting." },
  { t:"Enemies: patrol, chase, shoot", tags:["all","top-down","platformer","shooter"], lesson:"a6", why:"Three behaviours you can give different levels.", code:BYID.a6.code, bug:"Chaser too strong? Lower its steps below the player's speed." },
  { t:"Spawn things over time (clones)", tags:["shooter","runner","all"], lesson:"a2", why:"Rocks, enemies or coins appear during the game. Always delete clones.", code:BYID.a2.code, bug:"Game slowing down? Clones are never deleted." },
  { t:"Countdown timer and difficulty", tags:["all"], lesson:"i7", why:"A timer that resets each level and a formula that makes every level harder.", code:BYID.i7.code, bug:"Timer doesn't reset? Put it in 'when I receive [start level]'." },
  { t:"Level data in lists", tags:["all"], lesson:"a4", why:"Time limits and names for Levels 1–5 in lists.", code:BYID.a4.code, bug:"Wrong values? Delete all of the list before adding." },
  { t:"Reset the player (My Block)", tags:["all"], lesson:"a3", why:"One block to put the player back at each level's start.", code:BYID.a3.code, bug:"Player flickers? Tick 'run without screen refresh'." },
  { t:"Keys, locked doors and power-ups", tags:["all","maze","top-down","platformer"], lesson:"a11", why:"The exit only opens with the key; power-ups wear off.", code:BYID.a11.code, bug:"Door already open? Reset 'has key' at each level start." },
  { t:"Boss with health", tags:["extension","shooter","all"], lesson:"a12", why:"A final-level boss beaten by projectiles.", code:BYID.a12.code, bug:"Boss on every level? Check 'if level = 5'." },
  { t:"Shoot projectiles", tags:["shooter","top-down"], lesson:"a2", why:"Press space to fire a laser clone in the direction the player faces.",
    code:`when [space v] key pressed
create clone of (Laser v)

when I start as a clone
go to (Player v)
point in direction ([direction v] of (Player v))
show
repeat until <touching (edge v)?>
  move (10) steps
  if <touching (Boss v)?> then
    broadcast (hit boss v)
    delete this clone
  end
end
delete this clone`, bug:"Laser shows at the start? Hide the original Laser sprite." },
  { t:"Animate walking", tags:["all"], lesson:"i4", why:"Swap costumes while moving; stand still otherwise.", code:BYID.i4.code, bug:"Too fast? Increase the wait." },
  { t:"Title, pause, win and game over", tags:["all"], lesson:"a8", why:"A state variable controls which screen is showing.", code:BYID.a8.code, bug:"Player moves on the title? Check state = playing first." },
  { t:"Sound and feedback", tags:["all"], lesson:"i8", why:"Music loop on the Stage and a flash when a level is complete.", code:BYID.i8.code, bug:"Music stops the game? Use its own forever script." },
  { t:"Scrolling level (extension)", tags:["extension","platformer","runner"], lesson:"a7", why:"Move the world, not the player.", code:BYID.a7.code, bug:"All ground in one place? 'section' must be For this sprite only." },
  { t:"Debugging tools", tags:["all"], lesson:"a9", why:"Level-select keys and a bug alarm.", code:BYID.a9.code, bug:"Remember to remove cheats before sharing." }
];

return { LEVELS, LESSONS, ORDER, BYID, TOOLKIT };
})();
