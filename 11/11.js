import {test, input} from "./input.js";

const data = test
let sum = 412
// console.log(data)
const acc = (arr) => {
    let operandOne = isNaN(Number(arr[0])) ? sum: Number(arr[0])

    let operandTwo = isNaN(Number(arr[2])) ? sum: Number(arr[2])



    const operator = arr[1]

    // console.log(arr.join(' '), ' #########', operandOne, operator, operandTwo)

    if (operator === '+') sum = operandOne + operandTwo
    else sum = operandOne - operandTwo
    // console.log(sum, ' acc')
}

data
    .split('\n')
    .map(line => line.split(' '))
    .map(l => {
        l.shift()
        l.shift()
        return l
    }).forEach(line => {
    // console.log('--------------------- sum', sum, line.join(' '))
    if (line.length === 3) {
        acc(line)
    } else {
        // console.log(line)
        const conditionalNum = Number(line.pop())
        const condition = line.pop()
        // console.log(line.join(' '),condition, conditionalNum)

        if(condition === '<' && sum < conditionalNum) acc(line)
        else if(condition === '>' && sum > conditionalNum) acc(line)



    }
    // console.log('-------------------- sum', sum)

})

console.log(sum)

let s = Number.MIN_SAFE_INTEGER
while (s < Number.MAX_SAFE_INTEGER) {
    s++
}