const form = document.getElementById("postForm");
const feed = document.getElementById("feed");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const titulo = document.getElementById("titulo").value;
    const descripcion = document.getElementById("descripcion").value;
    const imagenInput = document.getElementById("imagen");

    //URL temporal de la imagen
    const imagenURL = URL.createObjectURL(imagenInput.files[0]);

    // card
    const card = document.createElement("div");
    card.classList.add("col-md-4");

    card.innerHTML = `
        <div class="card shadow-sm">
            <img src="${imagenURL}" class="card-img-top" alt="imagen">

            <div class="card-body">
                <h5 class="card-title">${titulo}</h5>
                <p class="card-text">${descripcion}</p>

                <button class="btn btn-light like-btn">
                    <i class="bi bi-heart"></i> 
                    <span class="like-count">0</span>
                </button>
            </div>
        </div>
    `;

    feed.prepend(card);

    // Evento de like
    const btnLike = card.querySelector(".like-btn");
    const icon = card.querySelector("i");
    const likeCount = card.querySelector(".like-count");

    btnLike.addEventListener("click", () => {
        let likes = parseInt(likeCount.textContent);
        likes++;

        likeCount.textContent = likes;
        icon.classList.remove("bi-heart");
        icon.classList.add("bi-heart-fill", "text-danger");
    });

    form.reset();
});
