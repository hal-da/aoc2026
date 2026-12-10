import {test, input} from './input.js'

const data = input
    .replaceAll('[','')
    .replaceAll(']','')
    .split(' ')

const calculator = (num, action) => {
    switch (action) {
        case '6':
        case '9':
        case '3':
            const res = num + '' + action
            // if(String(res).length > 4) console.log(num, res, String(res).length > 4 ? num : res)
            return res.length > 4 ? num : res
        case '*9':
        case '*7': {
            const operand = Number(action[1])
            const res = Number(num) * operand
            // console.log(num, res, String(res).length > 4 ? num : res)
            return String(res).length > 4 ? num : res
        }
        case '/2':
        case '/3': {
            const operand = Number(action[1])
            return Math.floor(Number(num) / operand)
        }
        case '1->9':
        case '0->9':
            const replace = action[0]
            return String(num).replaceAll(replace,'9')
        case 'bksp':
            const arr = String(num).split('')
            if(arr.length === 1) return '0'
            arr.pop()
            return arr.join('')
        case 'oct': {
            // console.log(Number(num), '################')
            // console.log(Number(num).toString(8),'##############')
            const res = Number(num).toString(8)
            return String(res).length > 4 ? num : res
        }
    }
}



//
// function allCombinations(arr, maxLen = 3) {
//     const result = [];
//     const current = [];
//
//     function backtrack() {
//         if (current.length > 0) result.push([...current]);
//         if (current.length === maxLen) return;
//         for (const item of arr) {
//             current.push(item);
//             backtrack();
//             current.pop();
//         }
//     }
//
//     backtrack();
//     return result;
// }
//
// const tes = [['9', 'oct']]
//
// const obj = {}
// const allCombs = allCombinations(data,data.length);
// // console.log(allCombs);
// allCombs.forEach(comb => {
//     let num = 0
//     comb.forEach(item => {
//         num = Number(calculator(num, item))
//     })
//     obj[num] = comb
// })
//
// // console.log(obj)
//
// let sum = 0
// Object.keys(obj).forEach(k => {
//     sum += Number(k)
// })
// console.log(sum)

const obj = {}

// const calc = (arr) => {
//     let sum = 0
//     console.log(arr)
//     // arr.forEach((item) => {
//     //     sum = calculator(sum, item)
//     // })
//     obj[sum] = arr
// }

function eachCombination(arr, callback, maxLen = arr.length) {
    const current = [];

    function backtrack() {
        if (current.length > 0) callback(...current);
        if (current.length === maxLen) return;
        for (const item of arr) {
            current.push(item);
            backtrack();
            current.pop();
        }
    }
    backtrack();
}

// const a = [3,5,6]

// eachCombination(a, calc)
eachCombination(data, (...items) => {
    // console.log(items);
    let sum = 0
    items.forEach((item) => {
        // console.log(item);
        // console.log(calculator(sum, item))
        sum = Number(calculator(sum, item))
    })
    obj[sum] = items
});

// console.log(obj)
let sum = 0
Object.keys(obj).forEach(k => {
    sum += Number(k)
})
console.log(sum)

// console.log(all)
//
// const t = 9
// console.log(t.toString(8))
// const s8 = t.toString(8)
// console.log(Number(s8).toString(8))
// console.log(t.length)
// const a = String(t).split('')
// a.pop()
// console.log(a.join(''))