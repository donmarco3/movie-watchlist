let watchListArr = []

const baseURL = "http://www.omdbapi.com/?apikey=1e01b461"
const searchBtn = document.getElementById('search-btn')
const userSearch = document.getElementById('user-search')
const mainEl = document.querySelector('main')

mainEl.innerHTML = `
            <div class="main-message">
                <p class="message">
                    Start exploring
                </p>
            </div>
        `

document.addEventListener('click', e => {
    if (e.target.id == "search-btn") {
        renderMovies()
    }
    else if (e.target.id == "add-to-watchlist-btn") {
        populateWatchList(e.target.parentElement.id)
    }
})

async function renderMovies() {
    const res = await fetch(`${baseURL}&s=${userSearch.value}`)
    const data = await res.json()
    
    if (data.Search) {
        mainEl.innerHTML = ""

        data.Search.forEach(movie => {
            fetch(`${baseURL}&i=${movie.imdbID}`)
                .then(res => res.json()) 
                .then(data => {
                    mainEl.innerHTML += `
                        <div class="movie-card">
                            <div class="poster-slot">
                                <img
                                    class="poster" 
                                    src="${data.Poster}"
                                    alt="Image not found">
                            </div>

                            <div class="movie-info">
                                <div class="title-and-rating">
                                    <h2>${data.Title}</h2>
                                    <p>&#127775; ${data.imdbRating}</p>
                                </div>
                                <div id="${data.imdbID}" class="extra-info">
                                    <p>${data.Year} |</p>
                                    <p>${data.Runtime} |</p>
                                    <p>${data.Genre}</p>
                                    <button
                                        id="add-to-watchlist-btn"
                                        class="btn add-to-watchlist-btn">
                                        &#10133; Watchlist
                                    </button>
                                    
                                </div>
                                <p class="movie-plot">${data.Plot}</p>
                            </div>
                        </div>
                        <br>
                    `
                })
            }
        )
    }
    else {
        mainEl.innerHTML = `
            <div class="main-message">
                <p class="message">
                    Unable to find what you're looking for.
                    Please try another search.
                </p>
            </div>
        `
    }
}

console.log(watchListArr)

async function populateWatchList(id) {
    const res = await fetch(`${baseURL}&i=${id}`)
    const data = await res.json()

    watchListArr.push(data)
    console.log(watchListArr)
    localStorage.setItem('watchlist-arr', JSON.stringify(watchListArr))
}