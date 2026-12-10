import {input, test, test2, test3, test4} from "./input.js";
const data = input

const p1 = (data) => {
    const pattern = 'roygbvroygbv'
    let position = 'r'
    let movement = 0
    for (let i = 0; i < data.length; i++) {
        const nextTarget = data[i]
        let positionI = pattern.indexOf(position) + 1
        if(nextTarget===position) movement +=6
        else {
            for (; positionI < pattern.length; positionI++) {
                if (pattern[positionI] === nextTarget) {
                    movement += positionI - pattern.indexOf(position)
                    position = nextTarget
                    break
                }
            }
        }
    }
    return movement
}

// p2:

const newOrder = 'rvbgyo'
const obj = {}
for (let d of data){
    if(obj[d])obj[d]++
    else obj[d] = 1
}

let newData = ''
let res = 0
Object.keys(obj).forEach(key => {
    res += (obj[key])*6
})
const rest = p1(Object.keys(obj).join(''))
console.log('rest: ',res, rest, res + rest)

newOrder.split('').forEach(o => {
    for (let i = 0; i < obj[o]; i++) {
        newData+=o;
    }
})
console.log((p1(data)))
console.log((p1(newData)))
