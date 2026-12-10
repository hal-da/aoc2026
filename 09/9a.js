import {test, testResult, test2, testResult2, input, tiny} from "./input.js";

const board = input
    .split('\n')
    .map(line => line.split(''))



const setCorners = board => {
    const l = board.length -1
    board[0][0] = 'F'
    board[0][l] = '7'
    board[l][0] = 'L'
    board[l][l] = 'J'
}

// setCorners(board)


const traverseBoard = board => {
    for (let i = 0; i <board.length; i++) {
        for (let j = 0; j < board.length; j++) {
            const s = board[i][j]
            let connectionsNOSW = ['_','_','_','_']
            // if(i===0 && j===1) console.log(s, '##########')
            // if(i===0 && j===2) console.log(s)
            if(s === '.') {
                let north, east, south, west
                if(i > 0) north = board[i-1][j]
                if(north && north === 'F' || north === '7' || north === '|' ) connectionsNOSW[0] = 1
                else if(!north || north !== '.') connectionsNOSW[0] = 0

                if(j < board.length-1) east =  board[i][j+1]
                if(east && east === 'J' || east === '7' || east === '-'  ) connectionsNOSW[1] = 1
                else if(!east || east !== '.') connectionsNOSW[1] = 0

                if(i < board.length-1) south = board[i+1][j]
                if(south && south === 'J' || south === 'L' || south === '|') connectionsNOSW[2] = 1
                else if(!south || south !== '.') connectionsNOSW[2] = 0

                if(j > 0)west = board[i][j-1]
                if(west && west === 'F' || west === 'L' || west === '-' ) connectionsNOSW[3] = 1
                else if(!west || west !== '.') connectionsNOSW[3] = 0

                // console.log(connectionsNOSW, i, j, connectionsNOSW.join(''))

                if((connectionsNOSW[1] === 0 && connectionsNOSW[3] === 0) || (connectionsNOSW[0] === 1 && connectionsNOSW[2] === 1)) board[i][j] = '|'
                if((connectionsNOSW[0] === 0 && connectionsNOSW[2] === 0) || (connectionsNOSW[1] === 1 && connectionsNOSW[3] === 1)) board[i][j] = '-'
                if((connectionsNOSW[2] === 0 && connectionsNOSW[3] === 0) || (connectionsNOSW[0] === 1 && connectionsNOSW[1] === 1)) board[i][j] = 'L'
                if((connectionsNOSW[1] === 0 && connectionsNOSW[2] === 0) || (connectionsNOSW[0] === 1 && connectionsNOSW[3] === 1)) board[i][j] = 'J'
                if((connectionsNOSW[0] === 0 && connectionsNOSW[3] === 0) || (connectionsNOSW[1] === 1 && connectionsNOSW[2] === 1)) board[i][j] = 'F'
                if((connectionsNOSW[0] === 0 && connectionsNOSW[1] === 0) || (connectionsNOSW[2] === 1 && connectionsNOSW[3] === 1)) board[i][j] = '7'
            }
        }
    }
}

traverseBoard(board)
traverseBoard(board)
traverseBoard(board)
traverseBoard(board)
traverseBoard(board)
traverseBoard(board)
traverseBoard(board)
traverseBoard(board)
traverseBoard(board)
traverseBoard(board)
traverseBoard(board)
traverseBoard(board)
traverseBoard(board)
traverseBoard(board)
traverseBoard(board)
traverseBoard(board)


let sum = 0
for (let i = 0; i < board.length; i++) {
    for (let j = 0; j < board[i].length; j++) {
        const baseTime = i+1 + j*1000
        const tile = board[i][j]
        if(tile === '|') sum += 2*baseTime
        if(tile === '-') sum += 3*baseTime
        if(tile === 'F') sum += 5*baseTime
        if(tile === '7') sum += 7*baseTime
        if(tile === 'L') sum += 11*baseTime
        if(tile === 'J') sum += 13*baseTime

        /*
        | takes 2 microseconds to print.
- takes 3 microseconds to print.
F takes 5 microseconds to print.
7 takes 7 microseconds to print.
L takes 11 microseconds to print.
J takes 13 microseconds to print.
         */



    }
}

console.log(sum, '8037864807', sum === 8037864807)
//6446996384