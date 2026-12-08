const TMDB_TOKEN = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzNjExZTc4ZDBiZDRlYWIwN2ZhOTVlYTM2MTNiOGFhZSIsIm5iZiI6MTc5NjAwMTI3Ni4zMzMsInN1YiI6IjZiMGNjZGZjNGE2NjM5NWE3ZTQ4MjdkMyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.N_OJFZsAEAQ6w7kU1-PJ34JKJpnN0Uj4GTDsoqnKYRA'

const handleSearch = () => {
  const movieName = document.getElementById("movie-name");
  const query = movieName.value.trim();

  if(!query) {
    console.log('Query invalid');
    
  }

  searchMovie(query)
};

function searchMovie(movie) {

const encodedQuery = encodeURIComponent(movie)
const url = `https://api.themoviedb.org/3/search/movie?query=${encodedQuery}`

  fetch(url, {
    method: 'GET',
    headers: {
        Authorization: `Bearer ${TMDB_TOKEN}`,
        accept: 'application/json'
  }})
    .then((response) => {
      if (!response.ok) throw new Error();
      return response.json();
    })
    .then((data) => {
      printingData(data)
    })
    .catch((error) => {
      console.error(error);
    });
}

const printingData = (data) => {
  const list = document.getElementById("list");
  const movies = data.results ?? [];

  if (movies.length === 0) {
    list.innerHTML = "<li>Película no encontrada</li>";
    return;
  }

  list.innerHTML = movies
    .map((movie) => {
      const year = movie.release_date ? movie.release_date.slice(0, 4) : "N/A";
      return `<li><strong>${movie.title}</strong> (${year}) — ${movie.overview}</li>`;
    })
    .join("");
};


