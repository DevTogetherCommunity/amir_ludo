// im gonna add some special mechanics as well to keep it fun since the player isn't physically throwing the dice
class Tile{

    constructor(type){
        this.type = type;
        this.content = [];
    }

}

const TILE_TYPE = {
    NORMAL: 0,
    SAFE: 1,

    RED_START: 2,
    GREEN_START: 3,
    BLUE_START: 4,
    YELLOW_START: 5,

    RED_HOME: 6,
    GREEN_HOME: 7,
    BLUE_HOME: 8,
    YELLOW_HOME: 9
};

class Player{

    constructor(color){

        this.color = color;
        this.characters = []; 
        this.globalEffects = []; 
        
    }

    addCharacters(position){
        this.characters.push(new Character(position,this.color));
    }

      addEffect(effect){
        this.globalEffects.push(effect)
    }
    
}

class  Effect{
    //
  
}


class Game {
    //
  
}
class Character{
    constructor(position, color){

        this.color = color;  // checkForSpecialStuff needs to know the color of Character, there's probably a more elegent way of handling this
        this.position = position;
        this.individualEffects  =  []; 

    }
    addEffect(effect){
        this.individualEffects.push(effect)
    }
    move(moveBy){

        //add effect logic 
        for (let i = 0; i < moveBy; i++) {
        // add logic to make sure Character doesn't move where it is not legally allowed to go
        this.position +=1;
        // checkForSpecialStuff(this);
     }
      
        
    }
}



//  I used AI for this specfic section
const board = [

    // Shared track (0-51)

    // Red starting section
    new Tile(TILE_TYPE.RED_START), // 0
    new Tile(TILE_TYPE.NORMAL),    // 1
    new Tile(TILE_TYPE.NORMAL),    // 2
    new Tile(TILE_TYPE.NORMAL),    // 3
    new Tile(TILE_TYPE.NORMAL),    // 4
    new Tile(TILE_TYPE.NORMAL),    // 5
    new Tile(TILE_TYPE.NORMAL),    // 6
    new Tile(TILE_TYPE.NORMAL),    // 7
    new Tile(TILE_TYPE.SAFE),      // 8
    new Tile(TILE_TYPE.NORMAL),    // 9
    new Tile(TILE_TYPE.NORMAL),    // 10
    new Tile(TILE_TYPE.NORMAL),    // 11
    new Tile(TILE_TYPE.NORMAL),    // 12

    // Green starting section
    new Tile(TILE_TYPE.GREEN_START), // 13
    new Tile(TILE_TYPE.NORMAL),      // 14
    new Tile(TILE_TYPE.NORMAL),      // 15
    new Tile(TILE_TYPE.NORMAL),      // 16
    new Tile(TILE_TYPE.NORMAL),      // 17
    new Tile(TILE_TYPE.NORMAL),      // 18
    new Tile(TILE_TYPE.NORMAL),      // 19
    new Tile(TILE_TYPE.NORMAL),      // 20
    new Tile(TILE_TYPE.SAFE),        // 21
    new Tile(TILE_TYPE.NORMAL),      // 22
    new Tile(TILE_TYPE.NORMAL),      // 23
    new Tile(TILE_TYPE.NORMAL),      // 24
    new Tile(TILE_TYPE.NORMAL),      // 25

    // Yellow starting section
    new Tile(TILE_TYPE.YELLOW_START), // 26
    new Tile(TILE_TYPE.NORMAL),       // 27
    new Tile(TILE_TYPE.NORMAL),       // 28
    new Tile(TILE_TYPE.NORMAL),       // 29
    new Tile(TILE_TYPE.NORMAL),       // 30
    new Tile(TILE_TYPE.NORMAL),       // 31
    new Tile(TILE_TYPE.NORMAL),       // 32
    new Tile(TILE_TYPE.NORMAL),       // 33
    new Tile(TILE_TYPE.SAFE),         // 34
    new Tile(TILE_TYPE.NORMAL),       // 35
    new Tile(TILE_TYPE.NORMAL),       // 36
    new Tile(TILE_TYPE.NORMAL),       // 37
    new Tile(TILE_TYPE.NORMAL),       // 38

    // Blue starting section
    new Tile(TILE_TYPE.BLUE_START), // 39
    new Tile(TILE_TYPE.NORMAL),     // 40
    new Tile(TILE_TYPE.NORMAL),     // 41
    new Tile(TILE_TYPE.NORMAL),     // 42
    new Tile(TILE_TYPE.NORMAL),     // 43
    new Tile(TILE_TYPE.NORMAL),     // 44
    new Tile(TILE_TYPE.NORMAL),     // 45
    new Tile(TILE_TYPE.NORMAL),     // 46
    new Tile(TILE_TYPE.SAFE),       // 47
    new Tile(TILE_TYPE.NORMAL),     // 48
    new Tile(TILE_TYPE.NORMAL),     // 49
    new Tile(TILE_TYPE.NORMAL),     // 50
    new Tile(TILE_TYPE.NORMAL),     // 51

    // Home stretches (52-71)

    // Red
    new Tile(TILE_TYPE.RED_HOME), // 52
    new Tile(TILE_TYPE.RED_HOME), // 53
    new Tile(TILE_TYPE.RED_HOME), // 54
    new Tile(TILE_TYPE.RED_HOME), // 55
    new Tile(TILE_TYPE.RED_HOME), // 56

    // Green
    new Tile(TILE_TYPE.GREEN_HOME), // 57
    new Tile(TILE_TYPE.GREEN_HOME), // 58
    new Tile(TILE_TYPE.GREEN_HOME), // 59
    new Tile(TILE_TYPE.GREEN_HOME), // 60
    new Tile(TILE_TYPE.GREEN_HOME), // 61

    // Yellow
    new Tile(TILE_TYPE.YELLOW_HOME), // 62
    new Tile(TILE_TYPE.YELLOW_HOME), // 63
    new Tile(TILE_TYPE.YELLOW_HOME), // 64
    new Tile(TILE_TYPE.YELLOW_HOME), // 65
    new Tile(TILE_TYPE.YELLOW_HOME), // 66

    // Blue
    new Tile(TILE_TYPE.BLUE_HOME), // 67
    new Tile(TILE_TYPE.BLUE_HOME), // 68
    new Tile(TILE_TYPE.BLUE_HOME), // 69
    new Tile(TILE_TYPE.BLUE_HOME), // 70
    new Tile(TILE_TYPE.BLUE_HOME)  // 71
];
// the rest is all me



// let's design the game loop
// 4 players, when it's their turn they throw a dice
// if the dice is 6, they get to (bring in a new Character  OR move a character of their choosing by 6) and throw their dice again
// the player gets to choose a character and move them by the number rolled exactly (accounting for where it's legal for them to move)
// after each move we check gamestate
// move onto the next player
