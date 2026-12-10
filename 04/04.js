import {test6, input} from './input.js'


const test2strings = (s1, s2) => {
    //console.log('s1', s1,'s2', s2)
    for (let i = 0; i < s1.length; i++) {
        if (s1.charAt(i) !== s2.charAt(i) && s1.charAt(i) !== '?') {
            return false
        }
    }
    return true
}

// console.log(test2strings('aa=xa', 'aa=?a'))
// console.log(test6.split('\n'))


const data = input
    .split('\n')
    .map(line => {
        const lineLength = line.length
        let l = line.replace(/^(\?)+/, '').replace(/(\?)+$/, '')
        if (l.length <= 1) return 1
        if (l.length === 2) return 2
        let substr = ''

        let m = lineLength

        while (l.length > 0) {
            substr += l.charAt(0)
            l = l.slice(1)
            let testString = ''
            for (; testString.length < lineLength; ) {
                testString += substr
            }
            if(test2strings(line,testString)){
                if(line === 'o??v???y')console.log('FOUND', substr, line)
                if(substr.length < m) m = substr.length
            }

            let revSubstring = substr.split('')
            for (let i = 0; i < substr.length; i++) {
                const firstSub = revSubstring.shift()
                revSubstring.push(firstSub)
                const s = revSubstring.join('')
                if(line === 'o??v???y')console.log(revSubstring)
                let testString = ''
                for (; testString.length < lineLength; ) {
                    testString += s
                }
                if(test2strings(line, testString)){
                    if(substr.length < m) m = substr.length
                }
            }

            // minimum
            const minimum = line.replaceAll('?','')
            for (let i = 0; i < minimum.length; i++) {

                for (let j = 0; j <= i; j++) {
                    // console.log('##########################################', i)
                    let testString = ''
                    let neMin = minimum + minimum[i]
                    for (; testString.length < lineLength; ) {
                        testString += neMin
                    }
                    if(test2strings(line, testString)){
                        if(minimum.length < m) m = neMin.length
                    }
                    testString = ''
                    let meMin = minimum + minimum[j]
                    for (; testString.length < lineLength; ) {
                        testString += meMin
                    }
                    if(test2strings(line, testString)){
                        if(minimum.length < m) m = meMin.length
                    }

                    testString = ''
                    meMin = minimum + minimum[i+1] + minimum[i]
                    for (; testString.length < lineLength; ) {
                        testString += meMin
                    }
                    if(test2strings(line, testString)){
                        if(minimum.length < m) m = meMin.length
                    }
                }

            }
        }
        // console.log(l, m, line)
        return m
    })

console.log(data.reduce((p,c)=>p+c))