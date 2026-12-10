import {test, testResult, test2, testResult2} from "./input.js";

const board = test2
    .split('\n')
    .map(line => line.split(''))



const setCorners = board => {
    const l = board.length -1
    board[0][0] = 'F'
    board[0][l] = '7'
    board[l][0] = 'L'
    board[l][l] = 'J'
}

setCorners(board)
// console.log(board)

const traverseRight = (i,j, board) => {

}

const traverseDown = (i,j, board) => {


}

const traverseBoard = board => {
    for (let i = 0; i <board.length; i++) {
        for (let j = 0; j < board.length; j++) {
            const s = board[i][j]
            let connectionsNOSW = [0,0,0,0]
            if(i===0 && j===1) console.log(s, '##########')
            // if(i===0 && j===2) console.log(s)
            if(s === '.') {
                let north, east, south, west
                if(i > 0) north = board[i-1][j]
                if(north && north === 'F' || north === '7' || north === '|' ) connectionsNOSW[0] = 1
                if(j < board.length-1) east =  board[i][j+1]
                if(east && east === 'J' || east === '7' || east === '-'  ) connectionsNOSW[1] = 1
                if(i < board.length-1) south = board[i+1][j]
                if(south && south === 'J' || south === 'L' || south === '|') connectionsNOSW[2] = 1
                if(j > 0)west = board[i][j-1]
                if(west && west === 'F' || west === 'L' || west === '-' ) connectionsNOSW[3] = 1

                console.log(connectionsNOSW, i, j, connectionsNOSW.join(''))
                const connectionsNOSWs = connectionsNOSW.join('')


                if(connectionsNOSWs === '0011') board[i][j] = '7'
                if(connectionsNOSWs === '1010') board[i][j] = '|'
                if(connectionsNOSWs === '0101') board[i][j] = '-'
                if(connectionsNOSWs === '1100') board[i][j] = 'L'
                if(connectionsNOSWs === '1001') board[i][j] = 'J'
                if(connectionsNOSWs === '0110') board[i][j] = 'F'


                if(
                    east
                    && west
                    && (west === 'F' && (east === 'J' || east === '7'))
                    || (west === 'L' && (east === 'J' || east === '7'))
                ) {
                    board[i][j] = '-'
                    console.log('###')
                }

                if(north && south
                && north === 'F' && (south === 'J' || south === '|' || south === 'L')
                    || south === 'L' && (north === '7' || north === '|' || north === 'F')

                ) board[i][j] = '|'
                // j = 100
                // i = 100

            }
        }
    }
}

traverseBoard(board)
traverseBoard(board)
traverseBoard(board)
traverseBoard(board)
console.table(board)

const testRes = testResult2.split('\n').map(line => line.split(''))

let testSuccess = true
for (let i = 0; i <board.length; i++) {
    for (let j = 0; j < board[i].length; j++) {
        if(board[i][j] !== testRes[i][j]) {
            console.error(testRes[i][j], board[i][j]);
            testSuccess = false
        }
    }
}
console.log('testSuccess', testSuccess)