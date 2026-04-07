// Define the Movie class
div = document.getElementById("movie-info")
class movie{
  #title;
  #cast
  #description
  #rating
  constructor(title = "", cast = [], description = "", rating = 0){
    this.#title = title
    this.#cast = cast
    this.#description = description
    this.#rating = rating
  }
  updateRating(newRating){
    this.#rating = newRating
  }

  displayinfo(){
    div.innerHTML += "<p>" + this.#title + this.#cast + this.#description + this.#rating +"</p>"
  }
  getTitle(){
    return this.#title
  }
}
let movie1 = new movie("The Shawshank Redemption",["Tim Robbins", "Morgan Freeman"]," Two imprisoned men bond over a number of years, finding eventual redemption through acts of common decency.",9.3 )
movie1.displayinfo()
// title, cast, description, rating
movies= [movie1,]
function updateMovieRating(title,newRating){
  for(i of movies){
    if (i.getTitle() == title){
      i.updateRating(newRating)

    }
  }

}
updateMovieRating("The Shawshank Redemption",87)
movie1.displayinfo()