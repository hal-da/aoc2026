import {test6, input} from './input.js'

const test2strings = (sub, line) => {
    //console.log('s1', s1,'s2', s2)
    for (let i = 0; i < line.length; i++) {
        try {
            if (sub.charAt(i) !== line.charAt(i) && line.charAt(i) !== '?') {
                return false
            }
        } catch (e) {
            console.log('##############', sub)
        }

    }
    return true
}

const testSubstrAgainstLine = (sub, line) => {
    let fullSub = sub
    while (fullSub.length < line.length) {
        fullSub += sub
        // console.log(fullSub)
    }
    return test2strings(fullSub, line)
}

function allCombinations(arr, maxLen = arr.length) {
    const result = [];
    const current = [];

    function backtrack() {
        if (current.length > 0) result.push([...current]);
        if (current.length === maxLen) return;
        for (const item of arr) {
            current.push(item);
            backtrack();
            current.pop();
        }
    }

    backtrack();
    return result;
}

const data = input
    .split('\n')
    .map(line => {
        const lineLength = line.length
        let lineWithoutQuest = line.replaceAll('?','')
        if (lineWithoutQuest.length <= 1) return 1
        if (lineWithoutQuest.length === 2) return 2
        const mySet = new Set(lineWithoutQuest)
        if(mySet.size === 1)return 1
        let l = line.replace(/^(\?)+/, '').replace(/(\?)+$/, '')
        if (l.length <= 1) return 1
        if (l.length === 2) return 2
        for (let i = 1; i < lineLength; i++) {
            const subStr = l.substring(0, i)
            if(testSubstrAgainstLine(subStr, line)) return subStr.length
            let reverseSubstring = subStr
            reverseSubstring = reverseSubstring.split('').reverse().join('')
            if(testSubstrAgainstLine(reverseSubstring, line)) return subStr.length
        }


        const alphabet = Array.from(mySet) //.sort((a, b) => a.length - b.length)

        const allCombs = allCombinations(alphabet, lineLength)
        let min = lineLength
        for(let i = 1; i < allCombs.length; i++) {
            const sub = allCombs[i].join('')
            if(testSubstrAgainstLine(sub, line)){
                if(sub.length < min) min = sub.length
            }
        }
        // return min
        // allCombs.forEach(comb => {
        //     // console.log(comb.join(''))
        //     if(comb.join('')=== 'ovyvo') console.log('FOUND IT')
        //     if(testSubstrAgainstLine(comb.join(''), line)) return comb.length
        //
        //
        //
        // })
        // console.log(allCombs)

        // console.log(alphabet)
        // console.log(alphabet.length)
        // console.log(Array.from(mySet))

        return min

    })
console.log(data)
console.log(data.reduce((a, b) => Number(a)+Number(b)))
// console.log(data)
// 8104 zu hoch