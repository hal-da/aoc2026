import {test1b, test6, test6b, test196, test1, input} from "./input.js";

const data = input
    .split('\n')
    .map(line => line.trim())
    .map(line => line.split(''));

const obj = {}
const secondPoints = {}
let counter = 0

const followPoint = (i,j) => {
    const key = `${i}/${j}`
    for (let k = i; k < data.length; k++) {
        for (let l = j+1; l < data[i].length; l++) {
            if(data[k][l]==='#') {
                secondPoints[key].push(`${k}/${l}`)
                followThirds(i, j, k, l)
            }
        }
    }
}

const followThirds = (i,j, k, l) => {
    let x, y

    const vektorI = k - i
    const vektorJ = l - j
    x = k + vektorJ
    y = l - vektorI

    if(x < data.length && y < data.length && x >= 0 && y >= 0 && data[x][y] === '#') {
        x = x - vektorI
        y = y - vektorJ
        if(x < data.length && y < data.length && x >= 0 && y >= 0 && data[x][y] === '#') {
            counter++
        }
    }
}

for (let i = 0; i < data.length; i++) {
    for (let j = 0; j < data[i].length; j++) {
        if(data[i][j] === '#') {
            if(obj[i])obj[i].push(j)
            else obj[i] = [j];
            secondPoints[`${i}/${j}`] = []
            followPoint(i,j)
        }
    }
}
console.log(counter)