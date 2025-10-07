
const fs = require("fs");
const data = fs.readFileSync("wordSearch.txt", "utf8");
const grid = data.split(/\n/);
const xmas = 'XMAS';
const rowMax = grid[0].length;
const columnMax = grid.length;
const directions = [
  [-1, -1], // up left
  [-1, 0], // up 
  [-1, 1], // up right
  [0, -1], // left 
  [0, 1], // right
  [1, -1], // down left
  [1, 0], // down
  [1, 1] // down right
]

let count = 0;
for(i = 0; i < columnMax; i++){
    for(j = 0; j < rowMax; j++){ // iterate through each char in wordsearch
        if(grid[i][j] === xmas.at(0)){
            directions.forEach(([rowChange, colChange]) => { // search in each direction
                let currCol = i;
                let currRow = j;
                let k = 0;
                while(
                    currCol >= 0 &&
                    currRow >= 0 &&
                    currCol < columnMax &&
                    currRow < rowMax &&
                    grid[currCol][currRow] == xmas.at(k)
                ){
                    k++;
                    currCol = i + k * colChange;
                    currRow = j + k * rowChange;
                }
                if(k == xmas.length){
                    count++;
                }
             })
            
        }
    }
}

console.log(count);

