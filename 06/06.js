import {test, data} from "./input.js";

// console.log(test)
const d = data
const obj = {}


let max = 0
d.split('\n')
    .map(row => row.split('-').map(row => row.split(',').map(Number)))
    .forEach(row => {
        const k = row[0][0]
        const v = row[1]
        if(!obj[k]) obj[k] = []
        if(k > max) max = k
        v.forEach(e => {
            obj[k].push(e)
            if(!obj[e])obj[e] = []
            obj[e].push(k)
            if(e>max) max = e
        })
    })



let corners = []
let edges = []
let cells = []
// let length = 0


Object.keys(obj).forEach(k => {
    // console.log(k, obj[k], obj[k].length)
    if(obj[k].length ===2){
        corners.push(Number(k))
    } else if(obj[k].length === 3){
        edges.push(Number(k))
    } else cells.push(k)
})
//

// console.log('corners', corners)
// console.log('edges', edges)
// console.log(max)
// console.log(Object.keys(obj).length)
const s = Object.keys(obj).length
const sideLength = Math.sqrt(s)
// console.log(Math.sqrt(s))
const arr = []
for (let i = 0; i < sideLength; i++) {
    arr.push(new Array(sideLength).fill(0))
}


arr[0][0] = Number(corners.shift())
// arr[0][1] = obj[arr[0][0]].shift()

// console.log(corners, '!!!!!!!!!!!!!!!!!!!!!!!!')
// top edge
for (let k = 1; k < sideLength; k++) {
    const possibleNeighbours = obj[arr[0][k-1]] // arr[2]
    const src = arr[0][k-1]
    // console.log(possibleNeighbours, src)
    // console.table(arr)
    for (let l = 0; l < possibleNeighbours.length; l++) {
        let neighbour = possibleNeighbours[l]
        // console.log('neighbour', neighbour)
        const indexEdges = edges.indexOf(neighbour)
        const indexCorners = corners.indexOf(neighbour)
        // console.log(indexEdges, neighbour, edges, '############')
        if((indexEdges > -1 || indexCorners > -1) && neighbour !== src ) {
            arr[0][k] = neighbour
            if(indexEdges > -1) {
                edges.splice(indexEdges, 1)
                // console.log(edges)
            }
            if(indexCorners > -1) {corners.splice(indexCorners, 1)}

            break
        }
    }
}

// console.table(arr)
// leftEdge
// console.log(corners, '!!!!!!!!!!!!!11')
for (let k = 1; k <sideLength; k++) {
    const possibleNeighbours = obj[arr[k-1][0]] // arr[2]
    const src = arr[k-1][0]
    // console.log('++++++++++++ src', src, possibleNeighbours)
    // console.table(arr)
    for (let l = 0; l < possibleNeighbours.length; l++) {
        let neighbour = possibleNeighbours[l]
        // console.log('neighbour', neighbour, edges)
        const indexEdges = edges.indexOf(neighbour)
        const indexCorners = corners.indexOf(neighbour)
        // console.log(indexEdges, neighbour, edges)
        if((indexEdges > -1 || indexCorners > -1) && neighbour !== src ) {
            arr[k][0] = neighbour
            if(indexEdges > -1) {
                edges.splice(indexEdges, 1)
                // console.log(edges)
            }
            if(indexCorners > -1) {
                // console.log('removing corner ', neighbour, 'üüüüüüüüüüüüüüü')
                corners.splice(indexCorners, 1)}
            break
        }
    }
}

// bottom edge
// top edge
const bottom = sideLength-1
for (let k = 1; k < sideLength; k++) {
    const possibleValues = obj[arr[bottom][k-1]] // arr[2]
    const src = arr[bottom][k-1]
    // console.log(possibleValues, src, '~~~~~~')
    // console.table(arr)
    for (let l = 0; l < possibleValues.length; l++) {
        let possibleValue = possibleValues[l]
        // console.log('possibleValue', possibleValue, 'src', src)
        const indexEdges = edges.indexOf(possibleValue)
        const indexCorners = corners.indexOf(possibleValue)
        // console.log(indexEdges, possibleValue, edges, '############')
        // console.log(indexCorners, possibleValue, corners, '++++++++++')
        if((indexEdges > -1 || indexCorners > -1) && possibleValue !== src  ) {
            arr[bottom][k] = possibleValue
            // console.log('setting', bottom, k, possibleValue)
            if(indexEdges > -1) {
                edges.splice(indexEdges, 1)
                // console.log(edges)
            }
            if(indexCorners > -1) {corners.splice(indexCorners, 1)}
            break
        }
    }
}
// console.log(corners, '!!!!!!!!!!!!!11')
for (let k = 1; k <sideLength; k++) {
    const possibleValues = obj[arr[k-1][bottom]] // arr[2]
    const src = arr[k-1][bottom]
    // console.log('++++++++++++ src', src, possibleNeighbours)
    // console.table(arr)
    for (let l = 0; l < possibleValues.length; l++) {
        let possibleValue = possibleValues[l]
        // console.log('neighbour', neighbour, edges)
        const indexEdges = edges.indexOf(possibleValue)
        const indexCorners = corners.indexOf(possibleValue)
        // console.log(indexEdges, neighbour, edges)
        if((indexEdges > -1 || indexCorners > -1) && possibleValue !== src ) {
            arr[k][bottom] = possibleValue
            if(indexEdges > -1) {
                edges.splice(indexEdges, 1)
                // console.log(edges)
            }
            if(indexCorners > -1) {
                // console.log('removing corner ', possibleValue, 'üüüüüüüüüüüüüüü')
                corners.splice(indexCorners, 1)}
            break
        }
    }
}
// console.table(arr[0])
// console.table(arr[bottom])


for (let i = 1; i < sideLength-1; i++) {
    for (let j = 1; j < sideLength-1; j++) {
        // console.log(i, j)
        const above = arr[i-1][j]
        const before = arr[i][j-1]
        const topLeft = arr[i-1][j-1]
        const objBefore = obj[before]
        const objAbove = obj[above]
        // console.log('obj[above]',obj[above], objAbove)
        // console.log('obj[before]', obj[before], objBefore)
        // console.log('above', above, 'before', before , 'topLeft', topLeft);
        for (let k = 0; k < objAbove.length; k++) {
            const aboveTarget = objAbove[k]
            // console.log('aboveTarget', aboveTarget)
            if(aboveTarget !== topLeft && objBefore.includes(aboveTarget)) {
                arr[i][j] = aboveTarget
                break
            }
        }
    }
}

// console.table(arr)
//
const centerIndex = Math.floor(sideLength/2)
console.log(arr[centerIndex][centerIndex])


/*
The light with ID 1 goes at coordinates 47,30.
The light with ID 2 goes at coordinates 29,59.
The light with ID 3 goes at coordinates 56,35.
 */
const testPuzzler2 = (targetArr=arr) => {
    // console.log('asserting', targetArr.length)
    for (let i = 0; i < targetArr.length; i++) {
        // console.log(i, targetArr[i])
        for (let j = 0; j < targetArr[i].length; j++) {
            // console.log(arr[i][j])
            if(targetArr[i][j] === 1) console.log(i === 47 && j === 30, '1', i, j, ' should be 47,30')
            if(targetArr[i][j] === 2) console.log(i === 29 && j === 59, '2', i, j, ' should be 29,59')
            if(targetArr[i][j] === 3) console.log(i === 56 && j === 35, '3', i, j, ' should be 56,35')
            if(targetArr[i][j] === 2026) console.log(2026, i, j, ' FOUND TARGET ')

        }
    }
}

const rotatedArr = new Array(100)
for (let i = 0; i < rotatedArr.length; i++) {
    rotatedArr[i] = new Array(100).fill(0)
}





const shiftI = 29-9
const shiftJ = 59-33


let arrS = arr[0].map((val, index) => arr.map(row => row[index]).reverse())
const arrSs = arrS[0].map((val, index) => arrS.map(row => row[index]).reverse())
testPuzzler2()
console.log('#########')
testPuzzler2(arrS)
console.log('#########')
testPuzzler2(arrSs)
// testPuzzler2(rotatedArr)
// console.table(rotatedArr[shiftI][shiftJ])

for (let i = 0; i < arrSs.length; i++) {
    for (let j = 0; j < arrSs.length; j++) {
        rotatedArr[i+shiftI][j+shiftJ] = arrSs[i][j]
        // console.log(arr[i][j])
        // console.log(rotatedArr[i+shiftI][j+shiftJ]);
        // console.log(i, shiftI, i+shiftI, rotatedArr[i+shiftI].length, rotatedArr[i+shiftI]);
    }
}

console.log('++++++++++++++++++++')
testPuzzler2(rotatedArr)



console.log(rotatedArr.length)