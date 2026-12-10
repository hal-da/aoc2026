

const puzzle1 = () => {

    const data = input

        .split('\n')

        .map(l => l.split(''))

    //log(data)

    const obj = {}


    for (let i = 0; i < data.length; i++) {

        for (let j = 0; j < data[i].length; j++) {

            if (data[i][j] === '#') {

                if (obj[i]) obj[i].push(j)

                else obj[i] = [j]

            }

        }

    }


    let counter = 0
    const isSquare = (p1, p2, p3, p4) => {

        const getIJ = (p) => p.split('/').map(Number)

        const [p1i, p1j] = getIJ(p1)

        const [p2i, p2j] = getIJ(p2)

        const [p3i, p3j] = getIJ(p3)

        const [p4i, p4j] = getIJ(p4)

        const dataLength = data.length

        if ((p4i + p4j + p3i + p3j) <= (p1i + p1j + p2i + p2j) || p4i >= dataLength || p4j >= dataLength || p3i >= dataLength || p3j >= dataLength) return false


        const p1_ = data[p1i][p1j]

        const p2_ = data[p2i][p2j]

        const p3_ = data[p3i][p3j]

        const p4_ = data[p4i][p4j]

        //console.log(p1_, p2_, p3_, p4_,(p1_ === p2_ === p3_ === p4_))


        return (

            //data[p1i][p1j] === data[p2i][p2j]

            data[p2i][p2j] === data[p3i][p3j]

            //&& data[p3i][p3j] === data[p4i][p4j]

            && data[p1i][p1j] === data[p4i][p4j]

        )

    }


    Object.keys(obj).forEach(key => {

        while (obj[key].length > 0) {

            const p1_i = Number(key)

            const p1_j = obj[key].shift()

            obj[key].forEach(p2_j => {

                const p1 = p1_i + '/' + p1_j

                const p2 = p1_i + '/' + p2_j

                const p3 = (p1_i + p2_j - p1_j) + '/' + p1_j

                const p4 = (p1_i + p2_j - p1_j) + '/' + p2_j

                const is = isSquare(p1, p2, p3, p4)

                if (isSquare(p1, p2, p3, p4)) counter++

            })

        }

    })


    // log(counter)

    return counter

}

