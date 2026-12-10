import {test, input} from "./input.js";
const data = test

const shovelTargetTest = `SHOVEL is between F and C`
const shovelTarget = `SHOVEL is between RJ and TWQQB`
const coordinates = {}

const at = []
const between = []
const from = []

const d = input
    .split('\n')

data
    .split('\n')
    .forEach(line => {
        const l = line.split(' ')
        if (l[2] === 'at') at.push(line)
        else if (l[2] === 'between') between.push(line)
        else if (l[3] === 'from') from.push(line)
    })


const processLine = (line) => {
    const l = line.split(' ')
    const pointName = l[0]
    // console.log(pointName)
    if(l[2] === 'at'){
        coordinates[pointName] = l[3].split(',').map(Number)
    }else if(l[2]==='between') {
        try {
            const a = l[3]
            const b = l[5]
            // console.log('a',a)
            // console.log('b',b)
            // console.log(coordinates)
            const coordinatesA = coordinates[a]
            const coordinatesB = coordinates[b]
            const differenceA = Math.abs((coordinatesA[0] - coordinatesB[0])/2)
            const differenceB = Math.abs((coordinatesB[1] - coordinatesB[1])/2)
            const A = [coordinatesA[0], coordinatesB[0]].sort((a, b) => a - b)[0]+differenceA
            const B = [coordinatesA[1], coordinatesB[1]].sort((a, b) => a - b)[0]+differenceB
            coordinates[l[0]] = [A,B]
        } catch (e) {
            // console.log(e)
            return line
        }

    } else if(l[3]==='from') {
        try{
            const from = coordinates[l[4]]
            // console.log(from)
            const [diffA, diffB] = l[2].split(',').map(Number)
            // console.log(line)
            // console.log(diffA, diffB, from, '#############')
            coordinates[l[0]] = [from[0]+diffA,from[1]+diffB]
        } catch(err) {
            // console.log(err)
            return line
        }
    }

    return ''
}

const firstAttempt = () => {
    let errorCount = 0

    while (d.length > 0 && errorCount <= 40000) {

        const line = d.shift()
        const res = processLine(line)
        if(res.length > 0) {
            d.push(line)
            errorCount++
        }
        console.log(d.length, 'äää')
    }
    console.log(coordinates)
    console.log(d)
}

// const obj = {
// }
// d.forEach(line => {
//     const l = line.split(' ')
//     const k = l.shift()
//     if(obj[k]) console.log(k, line, 'äääääääääääääää')
//     else  obj[k] = line
// })
//
// console.log(obj)

// console.log(at, from, between)
at.forEach((line) => {
    const l = line.split(' ')
    const name = l[0]
    coordinates[name] = l[3].split(',').map(Number)
})


const fillBetween = () => {
    between.forEach(line => {
        const l = line.split(' ')
        const a = l[3]
        const b = l[5]
        const coordinatesA = coordinates[a]
        const coordinatesB = coordinates[b]
        if(coordinatesA && coordinatesB){
            const differenceA = Math.abs((coordinatesA[0] - coordinatesB[0])/2)
            const differenceB = Math.abs((coordinatesB[1] - coordinatesB[1])/2)
            const A = [coordinatesA[0], coordinatesB[0]].sort((a, b) => a - b)[0]+differenceA
            const B = [coordinatesA[1], coordinatesB[1]].sort((a, b) => a - b)[0]+differenceB
            coordinates[l[0]] = [A,B]
        }
    })
}

const fillFrom = () => {
    from.forEach(line => {
        const l = line.split(' ')
        const fromCoordinates = coordinates[l[4]]
        if(fromCoordinates) {
            const [diffA, diffB] = l[2].split(',').map(Number)
            coordinates[l[0]] = [fromCoordinates[0]+diffA,fromCoordinates[1]+diffB]
        }
    })

}
fillFrom()
fillBetween()



console.log(coordinates)

fillFrom()
fillBetween()

console.log(coordinates)

fillFrom()
fillBetween()

console.log(coordinates)

fillFrom()
fillBetween()
fillFrom()
fillBetween()
fillFrom()
fillBetween()
fillFrom()
fillBetween()
fillFrom()
fillBetween()
fillFrom()
fillBetween()

console.log(coordinates)

/*
C 10410,13777 (-91,+60 from D).
Since SHOVEL is exactly halfway between F (9960,13817)
 */
