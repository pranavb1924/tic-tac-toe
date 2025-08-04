var player1 = true;
var gameOver = false;
var grid = [['','',''], ['','',''], ['','','']];
function handleClick(elementID){
    
    if (!gameOver){

    
    const button = document.getElementById(elementID);
    if (player1 && button.innerText === '-'){
    button.innerText = "X";
    button.style.color = "White";
    button.style.backgroundColor = "#FF6961"
    markGrid(elementID);
   setTimeout(() => {
            checkWinner();
        }, 0);
    player1 = false;
    document.getElementById('currentPlayer').textContent = "Player Two Please Make your Move";
    document.body.style.backgroundColor = "#FFC067";
    }

    else if (!player1 && button.innerText === '-'){
    button.innerText = "O";
    button.style.color = "White";
    button.style.backgroundColor = "#FFC067"
    markGrid(elementID);
    setTimeout(() => {
            checkWinner();
        }, 0);
    player1 = true;
    document.getElementById('currentPlayer').textContent = "Player One Please Make your Move";
        document.body.style.backgroundColor = "#FF6961";
    }
    }

    else{
        restart();
    }
}

function markGrid(elementID){

    switch(elementID){
        case "top-left":
            grid[0][0] = player1 ? 'X' : 'O'
            break;
            case "top-center":
                grid[0][1] = player1 ? 'X' : 'O';
                break;
                case "top-right":
                    grid[0][2] = player1 ? 'X' : 'O';
                    break;
                        case "middle-left":
                            grid[1][0] = player1 ? 'X' : 'O';
                            break;
                                case "middle-center":
                                    grid[1][1] = player1 ? 'X' : 'O';
                                    break;
                                        case "middle-right":
                                            grid[1][2] = player1 ? 'X' : 'O';
                                            break;
                                                case "bottom-left":
                                                    grid[2][0] = player1 ? 'X' : 'O';
                                                    break;
                                                        case "bottom-center":
                                                            grid[2][1] = player1 ? 'X' : 'O';
                                                            break;
                                                                case "bottom-right":
                                                                    grid[2][2] = player1 ? 'X' : 'O';
                                                                        break;
    }
}

function checkWinner(){

    // Row 1
    if (grid[0][0] === grid[0][1] && grid[0][0] === grid[0][2] && grid[0][0] !== ''){
        var winner = grid[0][0] == 'X' ? "Player 1" : "Player 2";
        alert("Game Over. Winner of the game is : " + winner);
        gameOver = true;
    }

    //Col 1
    else if (grid[0][0] === grid[1][0] && grid[0][0] === grid[2][0] && grid[0][0] !== ''){
        var winner = grid[0][0] == 'X' ? "Player 1" : "Player 2";
        alert("Game Over. Winner of the game is : " + winner);
        gameOver = true;
    }

    //Diag
    else if (grid[0][0] === grid[1][1] && grid[0][0] === grid[2][2] && grid[0][0] !== ''){
        var winner = grid[0][0] == 'X' ? "Player 1" : "Player 2";
        alert("Game Over. Winner of the game is : " + winner);
        gameOver = true;
    }

    //Diag 2
    else if (grid[0][2] === grid[1][1] && grid[0][2] === grid[2][0] && grid[0][2] !== ''){
        var winner = grid[0][0] == 'X' ? "Player 1" : "Player 2";
        alert("Game Over. Winner of the game is : " + winner);
        gameOver = true
    }

    //Row 2
    else if (grid[1][0] === grid[1][1] && grid[1][0] === grid[2][0] && grid[1][0] !== ''){
        var winner = grid[1][0] == 'X' ? "Player 1" : "Player 2";
        alert("Game Over. Winner of the game is : " + winner);
        gameOver = true;
    }

    //Row 3
    else if (grid[2][0] === grid[2][1] && grid[2][0] === grid[2][2] && grid[2][0] !== ''){
        var winner = grid[2][0] == 'X' ? "Player 1" : "Player 2";
        alert("Game Over. Winner of the game is : " + winner);
        gameOver = true;
    }

    //Col 2
    else if (grid[0][1] === grid[1][1] && grid[0][1] === grid[2][1] && grid[2][1] !== ''){
        var winner = grid[0][1] == 'X' ? "Player 1" : "Player 2";
        alert("Game Over. Winner of the game is : " + winner);
        gameOver = true;
    }

    //Col 3
    else if (grid[0][2] === grid[1][2] && grid[0][2] === grid[2][2] && grid[0][2] !== ''){
        var winner = grid[0][2] == 'X' ? "Player 1" : "Player 2";
        alert("Game Over. Winner of the game is : " + winner);
        gameOver = true;
    }

}

function restart(){
    location.reload();
}

