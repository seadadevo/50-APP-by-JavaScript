const container = document.querySelector(".container");
const input = document.querySelector("input");
const API_URL =
  "https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=3fd2be6f0c70a2a598f084ddfb75487c&page=1";
const IMG_PATH = "https://image.tmdb.org/t/p/w1280";
const SEARCH_API =
  'https://api.themoviedb.org/3/search/movie?api_key=3fd2be6f0c70a2a598f084ddfb75487c&query="';
const getMovies = async (Api) => {
  container.innerHTML = "Loading...";
  const res = await fetch(Api);
  const data = await res.json();
  const movies = data.results;
  console.log(movies);
  container.innerHTML = "";

  movies.sort((a, b) => b.vote_average - a.vote_average);

  displayMovies(movies);
};
const displayMovies = (movies) => {
  movies.forEach((movie) => {
    const movieEl = document.createElement("div");

    movieEl.className =
      " movie overflow-hidden  relative pb-[20px] w-[300px] h-[520px] bg-[#373b69] rounded-[5px] flex flex-col items-center gap-[10px] text-[#fff]";

    movieEl.innerHTML = ` 
       <div  >
        <img class="width-[200px] max-w-full rounded-[5px]" src="${
          IMG_PATH + movie.poster_path
        }" alt="${movie.title}" />
               <div class= "p-[10px]  flex items-center w-full  gap-[10px] justify-between " >
               <h2 class="text-[18px] font-bold " >${movie.title}</h2>
               <p class =" ${
                 movie.vote_average > 6
                   ? "text-[orange]"
                   : movie.vote_average > 8
                   ? "text-[green]"
                   : "text-[red]"
               } bg-[#22254b] p-[5px] rounded-[5px]">${movie.vote_average.toFixed(
      1
    )}</p>
               </div>
               
               <div class=" card p-[10px] w-full text-black bg-white absolute bottom-[-200%] ">
               <p class= "mb-[10px] font-bold text-[22px]">overview</p>
               <p class="text-[18px] font-semibold">${movie.overview}</p>
               </div>

       
        </div>  
       
       
       `;

    container.appendChild(movieEl);
  });
};

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const searchTerm = e.target.value;
    if ( searchTerm !== "sex") {
      getMovies(`${SEARCH_API}${encodeURIComponent(searchTerm)}`);
    } else if(searchTerm === " ") {
      getMovies(API_URL);
    }
   else if( searchTerm === "sex") {
      container.innerText = "You can't search by sex";
    }
  }
});

getMovies(API_URL);
