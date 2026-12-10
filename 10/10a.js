import {input} from "./input.js";

const maps = input.split(/\n\n/g).map(l => l.split('\n').map(l => l.split('')));

const findRobots = (map) => {
    const robots = []
    for (let i = 0; i < map.length; i++) {
        for (let j = 0; j < map[i].length; j++) {
            if (map[i][j] === '@') robots.push([i, j]);
        }
    }
    return robots;
}


const findShelter = (map, robot) => {
    const stack = [[...robot, 0]]
    const visited = []
    while (stack.length > 0) {
        let [posi, posj, counter] = stack.shift()
        if (!visited.find(arr => arr[0] === posi && arr[1] === posj)) visited.push([posi, posj, counter, map[posi][posj]])
        for (let i = -1; i <= 1; i++) {
            for (let j = -1; j <= 1; j++) {
                if ((i === 0 || j === 0)) {
                    const posIi = posi + i
                    const posJj = posj + j
                    const tile = map[posIi][posJj]
                    if ((tile === '.' ) && !visited.find(arr => arr[0] === posIi && arr[1] === posJj)) {
                        stack.push([posIi, posJj, counter + 1])
                    }
                    if (tile === 'S') return counter + 1
                }
            }
        }
    }
}

let sum = 1
maps.forEach((map) => {
    let res = 0
    const robots = findRobots(map);
    robots.forEach(robot => {
        let s = findShelter(map, robot)
        res += s
    })
    sum *= res
})
console.log(sum)
