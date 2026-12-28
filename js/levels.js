// [name, width, height, seed, extraOpenings, stars]
const WORLDS=[
 ["Beginner Mazes",[["First Steps",5,1,1],["One Turn",2,2,3],["Zigzag",3,3,7],["Short Path",4,3,11]]],
 ["The Wall Mazes",[["Brick Lane",5,4,21],["Dead Ends",6,5,22],["Twists",7,5,23],["The Warren",7,6,24]]],
 ["The Logic Mazes",[["Follow the Wall",8,6,31],["Loop It",8,7,32],["Functions",9,7,33],["Star Hunt",9,7,34,0,3]]],
 ["Advanced Mazes",[["Big Hall",10,8,41],["Crossroads",11,8,42,6],["Catacombs",12,9,43,4,3],["Spiral Keep",12,10,44,8]]],
 ["Final Adventure",[["The Gate",13,10,51,6,3],["Deep Maze",14,10,52,8,4],["Last Trial",14,11,53,10,4],["The Summit",15,11,54,12,5]]]];
const LEVELS=WORLDS.flatMap(([world,list])=>list.map(l=>({world,...buildMaze(l)})));
