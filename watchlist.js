const mainEl = document.querySelector('main')

document.addEventListener('click', e => {
    if (e.target.id == "remove-from-watchlist-btn") {
        removeFromWatchlist(e.target.dataset.id)
    }
})

function renderWatchlist() {
    if (JSON.parse(localStorage.getItem('watchlist-arr')).length == 0) {
        mainEl.innerHTML = `
            <div class="main-message">
                <p class="message">Your watchlist is looking a little empty...</p>
                <a
                    href="/"
                    id="add-movies-btn"
                    class="btn add-movies-btn">
                    &#10133; Let's add some movies!
                </a>
            </div>
        `
    }
    else {
        mainEl.innerHTML = "" // I love this line of code
        JSON.parse(localStorage.getItem('watchlist-arr')).forEach(movie => {
            mainEl.innerHTML += `
                <div class="movie-card">
                    <div class="poster-slot">
                        <img
                            class="poster" 
                            src="${movie.Poster}"
                            alt="Image not found">
                    </div>
    
                    <div class="movie-info">
                        <div class="title-and-rating">
                            <h2>${movie.Title}</h2>
                            <p>&#127775; ${movie.imdbRating}</p>
                        </div>
                        <div id="${movie.imdbID}" class="extra-info">
                            <p>${movie.Year} |</p>
                            <p>${movie.Runtime} |</p>
                            <p>${movie.Genre}</p>
                            <button
                                id="remove-from-watchlist-btn"
                                data-id="${movie.imdbID}"
                                class="btn remove-from-watchlist-btn">
                                &#10134; Watchlist
                            </button>
                        </div>
                        <p class="movie-plot">${movie.Plot}</p>
                    </div>
                </div>
                <br>
            `
        })
    }
}

function removeFromWatchlist(id) {
    let result = JSON.parse(localStorage.getItem('watchlist-arr')).filter(item => item.imdbID != id)
    console.log(`result of removing selected movie:`)
    console.log(result)
    localStorage.setItem('watchlist-arr', JSON.stringify(result))
    console.log(`current movies in watchlist:`)
    console.log(JSON.parse(localStorage.getItem('watchlist-arr')))

    if (JSON.parse(localStorage.getItem('watchlist-arr')).length == 0) {
        mainEl.innerHTML = `
            <div class="main-message">
                <p class="message">Your watchlist is looking a little empty...</p>
                <a
                    href="/"
                    id="add-movies-btn"
                    class="btn add-movies-btn">
                    &#10133; Let's add some movies!
                </a>
            </div>
        `
    }
    else {
        renderWatchlist()
    }
}

renderWatchlist()