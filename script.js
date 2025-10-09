// ------------------ AUTH ------------------
const users = JSON.parse(localStorage.getItem("users")) || [];
let loggedIn = localStorage.getItem("loggedInUser");
let redirectAfterLogin = localStorage.getItem("redirectAfterLogin");

// Register
if (document.getElementById("registerForm")) {
  document.getElementById("registerForm").addEventListener("submit", e => {
    e.preventDefault();
    const username = regUser.value.trim();
    const email = regEmail.value.trim();
    const password = regPass.value.trim();
    if (users.find(u => u.username === username)) {
      alert("Username already exists!");
      return;
    }
    users.push({ username, email, password });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Registered successfully!");
    window.location = "login.html";
  });
}

// Login
if (document.getElementById("loginForm")) {
  document.getElementById("loginForm").addEventListener("submit", e => {
    e.preventDefault();
    const username = loginUser.value.trim();
    const password = loginPass.value.trim();
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
      localStorage.setItem("loggedInUser", username);
      alert("Welcome " + username);
      if (redirectAfterLogin) {
        localStorage.removeItem("redirectAfterLogin");
        window.location = redirectAfterLogin;
      } else {
        window.location = "index.html";
      }
    } else {
      alert("Invalid credentials");
    }
  });
}

// Navbar behavior
if (document.getElementById("logoutBtn")) {
  const loginLink = document.getElementById("loginLink");
  const registerLink = document.getElementById("registerLink");
  const logoutBtn = document.getElementById("logoutBtn");
  const createBtn = document.getElementById("createBtn");

  if (loggedIn) {
    loginLink?.classList.add("hide");
    registerLink?.classList.add("hide");
    logoutBtn?.classList.remove("hide");
  }

  logoutBtn?.addEventListener("click", () => {
    localStorage.removeItem("loggedInUser");
    window.location.reload();
  });

  createBtn?.addEventListener("click", e => {
    e.preventDefault();
    if (!loggedIn) {
      localStorage.setItem("redirectAfterLogin", "screate_post.html");
      window.location = "login.html";
    } else {
      window.location = "screate_post.html";
    }
  });
}

// ------------------ SAMPLE POSTS ------------------
const samplePosts = [
  { id: 1, title: "Welcome to My Blog", content: "This is my first blog post!", author: "Admin" },
  { id: 2, title: "Frontend Tips", content: "CSS Grid, Flexbox, and clean UI design make your projects shine!", author: "Jane" },
  { id: 3, title: "UI/UX Basics", content: "Good design means consistency, readability, and simplicity.", author: "John" }
];
if (!localStorage.getItem("posts")) {
  localStorage.setItem("posts", JSON.stringify(samplePosts));
}

// ------------------ DISPLAY POSTS (with author + comments) ------------------
if (document.getElementById("posts")) {
  const postsContainer = document.getElementById("posts");
  const posts = JSON.parse(localStorage.getItem("posts")) || [];

  postsContainer.innerHTML = "";

  posts.forEach(post => {
    const comments = JSON.parse(localStorage.getItem(`comments_${post.id}`)) || [];
    const commentCount = comments.length;
    const author = post.author || "Anonymous";

    const card = document.createElement("div");
    card.classList.add("post-card");
    card.innerHTML = `
      <h3>${post.title}</h3>
      <p>${post.content.substring(0, 100)}...</p>
      <div class="post-meta">
        <span class="author">👤 ${author}</span>
        <span class="comments">💬 ${commentCount} comment${commentCount !== 1 ? "s" : ""}</span>
      </div>
      <a href="post.html?id=${post.id}" class="btn">Read More</a>
    `;
    postsContainer.appendChild(card);
  });
}

// ------------------ POST DETAIL + COMMENTS ------------------
if (document.getElementById("post-detail")) {
  const params = new URLSearchParams(window.location.search);
  const postId = Number(params.get("id"));
  const posts = JSON.parse(localStorage.getItem("posts")) || [];
  const post = posts.find(p => p.id === postId);
  const postContainer = document.getElementById("post-detail");

  postContainer.innerHTML = `
    <h2>${post.title}</h2>
    <p><b>👤 ${post.author || "Anonymous"}</b> • <i>${post.createdAt || "Unknown date"}</i></p>
    <p>${post.content}</p>
  `;

  const comments = JSON.parse(localStorage.getItem(`comments_${postId}`)) || [];
  const commentList = document.getElementById("comment-list");
  const commentForm = document.getElementById("comment-form");

  function renderComments() {
    commentList.innerHTML = comments.map(c =>
      `<div class="comment"><b>${c.user}</b>: ${c.text}</div>`
    ).join("");
  }

  commentForm.addEventListener("submit", e => {
    e.preventDefault();
    const user = loggedIn || document.getElementById("comment-user").value.trim() || "Guest";
    const text = document.getElementById("comment-text").value.trim();
    if (text) {
      comments.push({ user, text });
      localStorage.setItem(`comments_${postId}`, JSON.stringify(comments));
      renderComments();
      commentForm.reset();
    }
  });

  renderComments();
}

// ------------------ CREATE POST ------------------
if (document.getElementById("createPostForm")) {
  if (!loggedIn) {
    alert("Please login to create a post!");
    localStorage.setItem("redirectAfterLogin", "screate_post.html");
    window.location = "login.html";
  }

  const form = document.getElementById("createPostForm");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const title = document.getElementById("postTitle").value.trim();
    const content = document.getElementById("postContent").value.trim();
    if (!title || !content) return alert("Please fill in all fields.");

    const posts = JSON.parse(localStorage.getItem("posts")) || [];
    const newId = posts.length ? posts[posts.length - 1].id + 1 : 1;

    posts.push({
      id: newId,
      title,
      content,
      author: loggedIn || "Anonymous",
      createdAt: new Date().toLocaleString()
    });

    localStorage.setItem("posts", JSON.stringify(posts));

    alert("✅ Post created successfully!");
    window.location = "index.html";
  });
}
