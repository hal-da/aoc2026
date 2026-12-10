const input = `Seed: mvgwqphb
Password start: 1350
Password length: 16`

const test = `Seed: abcde
Password start: 60
Password length: 8`

let s = 'mvgwqphb'
const start = 1350
const length= 16
for (let i = 0; s.length < start+length; i++) {
// for (let i = 0; i < 4; i++) {

    const sub = s.substr(i, i+1).split('').reverse().join('')
    // console.log(sub)
    s += sub
    // console.log(s)
}

console.log(s.substr(start-1, length))