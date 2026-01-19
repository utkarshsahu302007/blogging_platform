script.js



function saveBlog() {
  let title = document.getElementById("title").value;
  let content = document.getElementById("content").value;

  let blogs = JSON.parse(localStorage.getItem("blogs")) || [];

  blogs.push({ title, content });

  localStorage.setItem("blogs", JSON.stringify(blogs));

  alert("Blog Published!");
  window.location.href = "index.html";
}

let blogList = document.getElementById("blogList");

if (blogList) {
  let blogs = JSON.parse(localStorage.getItem("blogs")) || [];

  blogs.forEach((blog, index) => {
    let div = document.createElement("div");
    div.innerHTML = `
      <h3>${blog.title}</h3>
      <p>${blog.content.substring(0, 100)}...</p>
      <a href="view.html?id=${index}">Read More</a>
    `;
    blogList.appendChild(div);
  });
}

let params = new URLSearchParams(window.location.search);
let id = params.get("id");

if (id !== null) {
  let blogs = JSON.parse(localStorage.getItem("blogs"));
  document.getElementById("blogTitle").innerText = blogs[id].title;
  document.getElementById("blogContent").innerText = blogs[id].content;
}