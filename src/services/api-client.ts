import axios from "axios"

export default axios.create({
    baseURL: 'https://api.rawg.io/api',
    params: {
        key: '601edbf70aee49c0b98546a2654c1452'
    }
})