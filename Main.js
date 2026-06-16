//Variables
{
//Lists to save spots for the games:
//B = Blank, X = X-Icon, O = O-Icon
var Game1;
var Game2;
var Game3;
var Game4;
var Game5;
var Game6;
var Game7;
var Game8;
var Game9;
var MainGame;

//List for the names
var Names = [];

//Variable to tell who's turn it is and images
var TurnIndex;
var Images = ["icon://fa-circle-o", "icon://fa-times"];

//A list so the 
var canBePlayed = [true, true, true, true, true, true, true, true, true];
}

//On Event for the buttons:
//PlayGameBtn, ChangeNameBtn, PlayAgainBtn
{
onEvent("PlayGameBtn", "click", function()
{
  setScreen("2:MainBoardScrn");
  reset();
});

onEvent("ChangeNameBtn", "click", function()
{
  reset();
  setScreen("1:HomeScrn");
});

onEvent("PlayAgainBtn", "click", function()
{
  reset();
  setScreen("1:HomeScrn");
});
}

//On event for the images that can be selected in each game
{
  //On events for Game 1:
  {
    onEvent("1:TopLeftImg", "click", function()
    {
      if(canBePlayed[0])
      {
        updateVisual(1, 1, Game1);
      }
    });
    
    onEvent("1:TopMiddleImg", "click", function()
    {
      if(canBePlayed[0])
      {
        updateVisual(2, 1, Game1);
      }
    });
    
    onEvent("1:TopRightImg", "click", function()
    {
      if(canBePlayed[0])
      {
        updateVisual(3, 1, Game1);
      }
    });
    
    onEvent("1:MiddleLeftImg", "click", function()
    {
      if(canBePlayed[0])
      {
        updateVisual(4, 1, Game1);
      }
    });
    
    onEvent("1:MiddleMiddleImg", "click", function()
    {
      if(canBePlayed[0])
      {
        updateVisual(5, 1, Game1);
      }
    });
    
    onEvent("1:MiddleRightImg", "click", function()
    {
      if(canBePlayed[0])
      {
        updateVisual(6, 1, Game1);
      }
    });
    
    onEvent("1:BottomLeftImg", "click", function()
    {
      if(canBePlayed[0])
      {
        updateVisual(7, 1, Game1);
      }
    });
    
    onEvent("1:BottomMiddleImg", "click", function()
    {
      if(canBePlayed[0])
      {
        updateVisual(8, 1, Game1);
      }
    });
    
    onEvent("1:BottomRightImg", "click", function()
    {
      if(canBePlayed[0])
      {
        updateVisual(9, 1, Game1);
      }
    });
  }
  
  //On events for Game 2:
  {
    onEvent("2:TopLeftImg", "click", function()
    {
      if(canBePlayed[1])
      {
        updateVisual(1, 2, Game2);
      }
    });
    
    onEvent("2:TopMiddleImg", "click", function()
    {
      if(canBePlayed[1])
      {
        updateVisual(2, 2, Game2);
      }
    });
    
    onEvent("2:TopRightImg", "click", function()
    {
      if(canBePlayed[1])
      {
        updateVisual(3, 2, Game2);
      }
    });
    
    onEvent("2:MiddleLeftImg", "click", function()
    {
      if(canBePlayed[1])
      {
        updateVisual(4, 2, Game2);
      }
    });
    
    onEvent("2:MiddleMiddleImg", "click", function()
    {
      if(canBePlayed[1])
      {
        updateVisual(5, 2, Game2);
      }
    });
    
    onEvent("2:MiddleRightImg", "click", function()
    {
      if(canBePlayed[1])
      {
        updateVisual(6, 2, Game2);
      }
    });
    
    onEvent("2:BottomLeftImg", "click", function()
    {
      if(canBePlayed[1])
      {
        updateVisual(7, 2, Game2);
      }
    });
    
    onEvent("2:BottomMiddleImg", "click", function()
    {
      if(canBePlayed[1])
      {
        updateVisual(8, 2, Game2);
      }
    });
    
    onEvent("2:BottomRightImg", "click", function()
    {
      if(canBePlayed[1])
      {
        updateVisual(9, 2, Game2);
      }
    });
  }
  
  //On events for Game 3:
  {
    onEvent("3:TopLeftImg", "click", function()
    {
      if(canBePlayed[2])
      {
        updateVisual(1, 3, Game3);
      }
    });
    
    onEvent("3:TopMiddleImg", "click", function()
    {
      if(canBePlayed[2])
      {
        updateVisual(2, 3, Game3);
      }
    });
    
    onEvent("3:TopRightImg", "click", function()
    {
      if(canBePlayed[2])
      {
        updateVisual(3, 3, Game3);
      }
    });
    
    onEvent("3:MiddleLeftImg", "click", function()
    {
      if(canBePlayed[2])
      {
        updateVisual(4, 3, Game3);
      }
    });
    
    onEvent("3:MiddleMiddleImg", "click", function()
    {
      if(canBePlayed[2])
      {
        updateVisual(5, 3, Game3);
      }
    });
    
    onEvent("3:MiddleRightImg", "click", function()
    {
      if(canBePlayed[2])
      {
        updateVisual(6, 3, Game3);
      }
    });
    
    onEvent("3:BottomLeftImg", "click", function()
    {
      if(canBePlayed[2])
      {
        updateVisual(7, 3, Game3);
      }
    });
    
    onEvent("3:BottomMiddleImg", "click", function()
    {
      if(canBePlayed[2])
      {
        updateVisual(8, 3, Game3);
      }
    });
    
    onEvent("3:BottomRightImg", "click", function()
    {
      if(canBePlayed[2])
      {
        updateVisual(9, 3, Game3);
      }
    });
  }
  
  //On events for Game 4:
  {
    onEvent("4:TopLeftImg", "click", function()
    {
      if(canBePlayed[3])
      {
        updateVisual(1, 4, Game4);
      }
    });
    
    onEvent("4:TopMiddleImg", "click", function()
    {
      if(canBePlayed[3])
      {
        updateVisual(2, 4, Game4);
      }
    });
    
    onEvent("4:TopRightImg", "click", function()
    {
      if(canBePlayed[3])
      {
        updateVisual(3, 4, Game4);
      }
    });
    
    onEvent("4:MiddleLeftImg", "click", function()
    {
      if(canBePlayed[3])
      {
        updateVisual(4, 4, Game4);
      }
    });
    
    onEvent("4:MiddleMiddleImg", "click", function()
    {
      if(canBePlayed[3])
      {
        updateVisual(5, 4, Game4);
      }
    });
    
    onEvent("4:MiddleRightImg", "click", function()
    {
      if(canBePlayed[3])
      {
        updateVisual(6, 4, Game4);
      }
    });
    
    onEvent("4:BottomLeftImg", "click", function()
    {
      if(canBePlayed[3])
      {
        updateVisual(7, 4, Game4);
      }
    });
    
    onEvent("4:BottomMiddleImg", "click", function()
    {
      if(canBePlayed[3])
      {
        updateVisual(8, 4, Game4);
      }
    });
    
    onEvent("4:BottomRightImg", "click", function()
    {
      if(canBePlayed[3])
      {
        updateVisual(9, 4, Game4);
      }
    });
  }
  
  //On events for Game 5:
  {
    onEvent("5:TopLeftImg", "click", function()
    {
      if(canBePlayed[4])
      {
        updateVisual(1, 5, Game5);
      }
    });
    
    onEvent("5:TopMiddleImg", "click", function()
    {
      if(canBePlayed[4])
      {
        updateVisual(2, 5, Game5);
      }
    });
    
    onEvent("5:TopRightImg", "click", function()
    {
      if(canBePlayed[4])
      {
        updateVisual(3, 5, Game5);
      }
    });
    
    onEvent("5:MiddleLeftImg", "click", function()
    {
      if(canBePlayed[4])
      {
        updateVisual(4, 5, Game5);
      }
    });
    
    onEvent("5:MiddleMiddleImg", "click", function()
    {
      if(canBePlayed[4])
      {
        updateVisual(5, 5, Game5);
      }
    });
    
    onEvent("5:MiddleRightImg", "click", function()
    {
      if(canBePlayed[4])
      {
        updateVisual(6, 5, Game5);
      }
    });
    
    onEvent("5:BottomLeftImg", "click", function()
    {
      if(canBePlayed[4])
      {
        updateVisual(7, 5, Game5);
      }
    });
    
    onEvent("5:BottomMiddleImg", "click", function()
    {
      if(canBePlayed[4])
      {
        updateVisual(8, 5, Game5);
      }
    });
    
    onEvent("5:BottomRightImg", "click", function()
    {
      if(canBePlayed[4])
      {
        updateVisual(9, 5, Game5);
      }
    });
  }
  
  //On events for Game 6:
  {
    onEvent("6:TopLeftImg", "click", function()
    {
      if(canBePlayed[5])
      {
        updateVisual(1, 6, Game6);
      }
    });
    
    onEvent("6:TopMiddleImg", "click", function()
    {
      if(canBePlayed[5])
      {
        updateVisual(2, 6, Game6);
      }
    });
    
    onEvent("6:TopRightImg", "click", function()
    {
      if(canBePlayed[5])
      {
        updateVisual(3, 6, Game6);
      }
    });
    
    onEvent("6:MiddleLeftImg", "click", function()
    {
      if(canBePlayed[5])
      {
        updateVisual(4, 6, Game6);
      }
    });
    
    onEvent("6:MiddleMiddleImg", "click", function()
    {
      if(canBePlayed[5])
      {
        updateVisual(5, 6, Game6);
      }
    });
    
    onEvent("6:MiddleRightImg", "click", function()
    {
      if(canBePlayed[5])
      {
        updateVisual(6, 6, Game6);
      }
    });
    
    onEvent("6:BottomLeftImg", "click", function()
    {
      if(canBePlayed[5])
      {
        updateVisual(7, 6, Game6);
      }
    });
    
    onEvent("6:BottomMiddleImg", "click", function()
    {
      if(canBePlayed[5])
      {
        updateVisual(8, 6, Game6);
      }
    });
    
    onEvent("6:BottomRightImg", "click", function()
    {
      if(canBePlayed[5])
      {
        updateVisual(9, 6, Game6);
      }
    });
  }
  
  //On events for Game 7:
  {
    onEvent("7:TopLeftImg", "click", function()
    {
      if(canBePlayed[6])
      {
        updateVisual(1, 7, Game7);
      }
    });
    
    onEvent("7:TopMiddleImg", "click", function()
    {
      if(canBePlayed[6])
      {
        updateVisual(2, 7, Game7);
      }
    });
    
    onEvent("7:TopRightImg", "click", function()
    {
      if(canBePlayed[6])
      {
        updateVisual(3, 7, Game7);
      }
    });
    
    onEvent("7:MiddleLeftImg", "click", function()
    {
      if(canBePlayed[6])
      {
        updateVisual(4, 7, Game7);
      }
    });
    
    onEvent("7:MiddleMiddleImg", "click", function()
    {
      if(canBePlayed[6])
      {
        updateVisual(5, 7, Game7);
      }
    });
    
    onEvent("7:MiddleRightImg", "click", function()
    {
      if(canBePlayed[6])
      {
        updateVisual(6, 7, Game7);
      }
    });
    
    onEvent("7:BottomLeftImg", "click", function()
    {
      if(canBePlayed[6])
      {
        updateVisual(7, 7, Game7);
      }
    });
    
    onEvent("7:BottomMiddleImg", "click", function()
    {
      if(canBePlayed[6])
      {
        updateVisual(8, 7, Game7);
      }
    });
    
    onEvent("7:BottomRightImg", "click", function()
    {
      if(canBePlayed[6])
      {
        updateVisual(9, 7, Game7);
      }
    });
  }
  
  //On events for Game 8:
  {
    onEvent("8:TopLeftImg", "click", function()
    {
      if(canBePlayed[7])
      {
        updateVisual(1, 8, Game8);
      }
    });
    
    onEvent("8:TopMiddleImg", "click", function()
    {
      if(canBePlayed[7])
      {
        updateVisual(2, 8, Game8);
      }
    });
    
    onEvent("8:TopRightImg", "click", function()
    {
      if(canBePlayed[7])
      {
        updateVisual(3, 8, Game8);
      }
    });
    
    onEvent("8:MiddleLeftImg", "click", function()
    {
      if(canBePlayed[7])
      {
        updateVisual(4, 8, Game8);
      }
    });
    
    onEvent("8:MiddleMiddleImg", "click", function()
    {
      if(canBePlayed[7])
      {
        updateVisual(5, 8, Game8);
      }
    });
    
    onEvent("8:MiddleRightImg", "click", function()
    {
      if(canBePlayed[7])
      {
        updateVisual(6, 8, Game8);
      }
    });
    
    onEvent("8:BottomLeftImg", "click", function()
    {
      if(canBePlayed[7])
      {
        updateVisual(7, 8, Game8);
      }
    });
    
    onEvent("8:BottomMiddleImg", "click", function()
    {
      if(canBePlayed[7])
      {
        updateVisual(8, 8, Game8);
      }
    });
    
    onEvent("8:BottomRightImg", "click", function()
    {
      if(canBePlayed[7])
      {
        updateVisual(9, 8, Game8);
      }
    });
  }
  
  //On events for Game 9:
  {
    onEvent("9:TopLeftImg", "click", function()
    {
      if(canBePlayed[8])
      {
        updateVisual(1, 9, Game9);
      }
    });
    
    onEvent("9:TopMiddleImg", "click", function()
    {
      if(canBePlayed[8])
      {
        updateVisual(2, 9, Game9);
      }
    });
    
    onEvent("9:TopRightImg", "click", function()
    {
      if(canBePlayed[8])
      {
        updateVisual(3, 9, Game9);
      }
    });
    
    onEvent("9:MiddleLeftImg", "click", function()
    {
      if(canBePlayed[8])
      {
        updateVisual(4, 9, Game9);
      }
    });
    
    onEvent("9:MiddleMiddleImg", "click", function()
    {
      if(canBePlayed[8])
      {
        updateVisual(5, 9, Game9);
      }
    });
    
    onEvent("9:MiddleRightImg", "click", function()
    {
      if(canBePlayed[8])
      {
        updateVisual(6, 9, Game9);
      }
    });
    
    onEvent("9:BottomLeftImg", "click", function()
    {
      if(canBePlayed[8])
      {
        updateVisual(7, 9, Game9);
      }
    });
    
    onEvent("9:BottomMiddleImg", "click", function()
    {
      if(canBePlayed[8])
      {
        updateVisual(8, 9, Game9);
      }
    });
    
    onEvent("9:BottomRightImg", "click", function()
    {
      if(canBePlayed[8])
      {
        updateVisual(9, 9, Game9);
      }
    });
  }
}

//updateVisual updates everything on the screen one a image is clicked
//The param. indivisual is the spot that was selected for the images, has to be an int
//The param. box is the spot that was selected for the game to play on, has to be a int
//The param. list is used to change the information in the bg, has to be a list
function updateVisual(indivisual, box, list)
{
  var item = Images[TurnIndex % 2];
  var positions = ["TopLeft", "TopMiddle", "TopRight", "MiddleLeft", "MiddleMiddle", "MiddleRight", "BottomLeft", "BottomMiddle", "BottomRight"];
  if(list[indivisual - 1] == "B" && MainGame[box - 1] == "B")
  {
    setImageURL(box + ":" + positions[indivisual - 1] + "Img", item);
    updateBg(list, indivisual, item);

    for(var i = 0; i < 9; i++)
    {
      setProperty("MainBoard" + positions[i] + "Img", "border-color", "white");
      canBePlayed[i] = false;
    }
    if(MainGame[indivisual - 1] == "B")
    {
      setProperty("MainBoard" + positions[indivisual - 1] + "Img", "border-color", "black");
      canBePlayed[indivisual - 1] = true;
    }
    else if(MainGame[indivisual - 1] == "X" || MainGame[indivisual - 1] == "O")
    {
      for(var x = 0; x < 9; x++)
      {
        if(MainGame[x] == "B")
        {
          setProperty("MainBoard" + positions[x] + "Img", "border-color", "black");
          canBePlayed[x] = true;
        }  
      }
    }
    if(checkWin(list, item))
    {
      setImageURL("MainBoard" + positions[box - 1] + "Img", item);
      updateBg(MainGame, box, item);
      if(checkWin(MainGame, item))
      {
        setScreen("3:WinScrn");
        setText("WinScrnLbl", Names[TurnIndex % 2] + "'s Won");
      }
    }
    
    TurnIndex++;
    setText("MainBoardLbl", Names[TurnIndex % 2] + "'s Turn");
    console.log(canBePlayed);
  }
}

//updateBg adds and removes an item from the list using the item given
//The param. list is the list to change the index
//The param. place is the spot to put the new item and remove the old one, has to be an int
//The param. item is a string of either the image or just the letter to check inside the list
function updateBg(list, place, item)
{
  if(item == "icon://fa-times")
  {
    item = "X";
  }
  else
  {
    item = "O";
  }
  insertItem(list, place, item);
  removeItem(list, place - 1);
}

//Checks to see if there are any 3 in a rows with the items in the list
//The param. list is a list that needs to be checked
//The param. item is a string of either the image or just the letter to check inside the list
function checkWin(list, item)
{
  if(item == "icon://fa-times")
  {
    item = "X";
  }
  else
  {
    item = "O";
  }
  var wins = ["1, 2, 3", "4, 5, 6", "7, 8, 9", "1, 4, 7", "2, 5, 8", "3, 6, 9", "1, 5, 9", "3, 5, 7"];
  for(var i = 0; i < wins.length; i++)
  {
    if(list[wins[i].charAt(0) - 1] == item && list[wins[i].charAt(3) - 1] == item && list[wins[i].charAt(6) - 1] == item)
    {
      return true;
    }
  }
  return false;
}

//Changes all Images back into what they should be
//Main Game is witched back to the board
//Each seperate Games outline color is made white
//and is changed back into the game
//Each image inside each game is made blank
function reset()
{
  Game1 = ["B","B","B","B","B","B","B","B","B"];
  Game2 = ["B","B","B","B","B","B","B","B","B"];
  Game3 = ["B","B","B","B","B","B","B","B","B"];
  Game4 = ["B","B","B","B","B","B","B","B","B"];
  Game5 = ["B","B","B","B","B","B","B","B","B"];
  Game6 = ["B","B","B","B","B","B","B","B","B"];
  Game7 = ["B","B","B","B","B","B","B","B","B"];
  Game8 = ["B","B","B","B","B","B","B","B","B"];
  Game9 = ["B","B","B","B","B","B","B","B","B"];
  MainGame = ["B","B","B","B","B","B","B","B","B"];
  Names = [];
  canBePlayed = [true, true, true, true, true, true, true, true, true];
  appendItem(Names, getText("Name2TI"));
  appendItem(Names, getText("Name1TI"));
  setText("Name1TI", "");
  setText("Name2TI", "");
  TurnIndex = 1;
  setText("MainBoardLbl", Names[1] + "'s Turn");
  
  
  var positions = ["TopLeft", "TopMiddle", "TopRight", "MiddleLeft", "MiddleMiddle", "MiddleRight", "BottomLeft", "BottomMiddle", "BottomRight"];
  
  var index = 0;
  
  while (index < 9)
  {
    setProperty("MainBoard" + positions[index] + "Img", "border-color", "white");
    setImageURL("MainBoard" + positions[index] + "Img", "4Geraden4Schnittpunkte.png");
    for(var i = 1; i < 10; i++)
    {
      setImageURL((i) + ":" + positions[index] + "Img", "icon://fa-square");
    }
    index++;
  }
  setProperty("MainBoardImg", "image", "4Geraden4Schnittpunkte.png");
}

//CCL Tic Tac Toe Background: https://upload.wikimedia.org/wikipedia/commons/a/a5/4Geraden4Schnittpunkte.png 
