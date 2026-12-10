import {test} from "./input.js";

const maps = test.split(/\n\n/g).map(l => l.split('\n').map(l => l.split('')));

const robot = '@'
const shelter = 'S'


console.table(maps[0]);

const findRobots = (map) => {
    const robots = []
    for (let i = 0; i < map.length; i++) {
        for (let j = 0; j < map[i].length; j++) {
            if (map[i][j] === robot) robots.push([i, j]);
        }
    }
    return robots;
}


const findShelter = (map, robot) => {

    const [startPosI, startPosJ] = robot


    const findAdjacentTiles = (posI, posJ, steps = 1) => {
        const neighbours = []
        for (let i = -1; i <= 1; i++) {
            for (let j = -1; j <= 1; j++) {
                if ( map[posI + i][posJ + j] === '.' || map[posI + i][posJ + j] === shelter && (i!== 0 && j !== 0)) neighbours.push([posI + i, posJ + j, steps++, map[posI + i][posJ + j]])
                if(map[posI + i][posJ + j] === 'S') console.log('++++++++++++++++++++', map[posI + i][posJ + j])
            }
        }
        console.log('finding neighbours for ', posI, posJ, neighbours)

        return neighbours
    }
    const stack = [[startPosI, startPosJ]]//findAdjacentTiles(startPosI, startPosJ)
    const visited = []
    let a = 0
    // while (stack.length > 0) {
    while (a < 190) {
        const tile = stack.shift()
        const neighbours = findAdjacentTiles(...tile)
        // console.log(neighbours, 'ääääääääääääääääää')
        const tileS = tile.join('')
        // console.log(tileS, 'tileS')
        if(!visited.includes(tileS))visited.push(tileS)
        neighbours.forEach(neighbour => {
            const neighbourS = neighbour.join('')
            // console.log('visited', visited, neighbourS, !visited.includes(neighbourS))
            if (!visited.includes(neighbourS)) {
                // console.log('pushing ', neighbour)
                stack.push(neighbour)
            }
            if (neighbour.at(-1)===shelter) console.log(neighbour, ' !!!!!!!!!!!!!!!!!!!!1')
        })
        // console.log('visited', visited)
        a++
    }

    // console.log(stack, '########', robot)


}


const testRobots = findRobots(maps[0]);
// console.log(testRobots);
// testRobots.forEach(robot => {
//     findShelter(maps[0], robot);
// })

for (let i = 0; i < 1 ; i++) {
    findShelter(maps[0], testRobots[0]);

}