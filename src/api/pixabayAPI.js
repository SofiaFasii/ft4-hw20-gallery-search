const URL = 'https://pixabay.com/api/'
const API_KEY = '57280664-73e0c70a0e8748ccf6861f56f'

export const fetchImages = async (word, pageNumber) => {
    try {
        const resp = await fetch(`${URL}?image_type=photo&orientation=horizontal&q=${word}&page=${pageNumber}&per_page=12&key=${API_KEY}`)
        if (!resp.ok) {
            throw new Error(resp.status);
        }
        const data = await resp.json()
        return data.hits
    } catch (err) {
        console.log(err)
    }
}