

const apiUrl ='';
const apiKey='';



function getCinema() {
    let title = document.querySelector('input').value;

fetch(`${apiUrl}?t=${title}&apiKey=${apiKey}`).then((Response) => { return Response.json(); })
.then((data) =>{
    data.Error ? alert(data.Error) : renderCinema(data);
    renderCinema(data)
})

}

function renderCinema(film) {
    document.querySelector('.desc').innerHTML =`
         <img src="${film.Poster}" alt="poster">
                <table>
                    <tr>
                        <td>Year</td>
                        <td>${film.Year}</td>
                        <tr>
                        </tr>
                        <td>Runtime</td>
                        <td>${film.Runtime}</td>
                        <tr>
                        </tr>
                        <td>Genre</td>
                        <td>${film.Genre}</td>
                        <tr>
                        </tr>
                        <td>Writer</td>
                        <td>${film.Writer}</td>
                        <tr>
                        </tr>
                        <td>Country</td>
                        <td>${film.Country}</td>
                        <tr>
                        </tr>
                        <td>Metascore</td>
                        <td>${film.Metascore}</td>
                        <tr>
                        </tr>
                        <td>Type</td>
                        <td>${film.Type}</td>
                        <tr>
                        </tr>                   
                    </tr>
                    <td>Plot</td>
                    <td>${film.Plot}</td>
                    </tr>


                </table>
                `

                document.querySelector('.bg-image').style.backgroundImage = `url(${film.Poster})`;
}


document.querySelector('button').onclick = getCinema;


