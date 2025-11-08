 var cardBg;

    function deletePost() {
      var card = event.target.closest(".card");
      card.remove();
    }

    function editPost() {
      var card = event.target.closest(".card");
      var title = card.querySelector(".card-title").innerText;
      var description = card.querySelector(".card-text").innerText;
      document.getElementById("title").value = title;
      document.getElementById("description").value = description;
      card.remove();
    }

    function post() {
      var title = document.getElementById("title").value;
      var description = document.getElementById("description").value;
      var posts = document.getElementById("posts");

      if (title.trim() && description.trim()) {
        posts.innerHTML += `
          <div class="card mb-3">
            <div class="card-header fw-bold">@Post</div>
            <div style="background-image: url(${cardBg || ''});" class="card-body">
              <h5 class="card-title">${title}</h5>
              <p class="card-text">${description}</p>
            </div>
            <div class="d-flex justify-content-end gap-2 p-2">
              <button onclick="editPost()" class="btn btn-success btn-sm">Edit</button>
              <button onclick="deletePost()" class="btn btn-danger btn-sm">Delete</button>
            </div>
          </div>`;
        document.getElementById("title").value = "";
        document.getElementById("description").value = "";
      } else {
        Swal.fire({
          icon: "error",
          title: "Empty Post...",
          text: "Please enter title and description",
        });
      }
    }

    function selectImg(src) {
      cardBg = src;
      var bgImg = document.getElementsByClassName("bgImg");
      for (var i = 0; i < bgImg.length; i++) {
        bgImg[i].classList.remove("selectedImg");
      }
      event.target.classList.add("selectedImg");
    }
  
    Swal.mixin({
  icon: null,
  showConfirmButton: false,
  timer: 1000
});
