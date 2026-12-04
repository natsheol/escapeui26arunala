const NAVBAR_HTML = `
<header class="navbar-wrapper">
  <nav class="navbar">
    <a href="index.html" class="logo-group">
      <img src="./assets/logouiac.png" alt="Logo UIAC" class="nav-logo-img">
      <img src="./assets/logoescape.png" alt="Logo escapeui" class="nav-logo-img">
    </a>

    <!-- Checkbox tersembunyi + Tombol Hamburger Mobile -->
    <input type="checkbox" id="nav-toggle" class="nav-toggle">
    <label for="nav-toggle" class="hamburger-btn" aria-label="Toggle Menu">
      <span></span>
      <span></span>
      <span></span>
    </label>

    <ul class="nav-links">
      <li><a href="index.html">Home</a></li>
      <li><a href="index.html#about">About Us</a></li>
      <li class="dropdown">
        <a href="index.html#competitions">Competitions ▾</a>
        <ul class="dropdown-menu">
          <li><a href="yec.html">Youthnovation Essay (YEC)</a></li>
          <li><a href="iec.html">Insightnovation Essay (IEC)</a></li>
          <li><a href="poster.html">Poster Competition</a></li>
        </ul>
      </li>
      <!--<li><a href="index.html#timeline">Timeline</a></li> -->
    </ul>
  </nav>
</header>
`;

const FOOTER_HTML = `
<footer class="footer">
  <div class="container footer-grid">
    <div class="footer-brand">
      <a href="index.html" class="logo-group">
        <img src="./assets/logouiac.png" alt="Logo UIAC" class="footer-logo-img">
      </a>
      <h4>Ruang ide,<br>langkah perubahan.</h4>
      <p>Wadah generasi muda untuk berkarya, berkolaborasi, dan menghasilkan gagasan yang berdampak.</p>
    </div>

    <div class="footer-col">
      <h5>Navigation</h5>
      <ul>
        <li><a href="index.html">Home</a></li>
        <li><a href="yec.html">YEC</a></li>
        <li><a href="iec.html">IEC</a></li>
        <li><a href="poster.html">Poster Competition</a></li>
      </ul>
    </div>

    <div class="footer-col">
      <h5>Information</h5>
      <ul>
        <li><a href="#">Guidebooks</a></li>
        <li><a href="yec.html#toa">Terms of Agreement</a></li>
        <li><a href="yec.html#reg-fee">Registration Fee</a></li>
        <li><a href="yec.html#cp">Contact</a></li>
      </ul>
    </div>

    <div class="footer-col">
      <h5>Contact Us</h5>
      <ul class="contact-list">
        <li>
          <strong>Email</strong>
          <a href="mailto:escape.uiac2026@gmail.com">escape.uiac2026@gmail.com</a>
        </li>
        <li>
          <strong>LinkedIn</strong>
          <span>ESCAPE UI</span>
        </li>
        <li>
          <strong>Instagram</strong>
          <a href="https://instagram.com/escape_ui" target="_blank">@escape_ui</a>
        </li>
        <li>
          <strong>TikTok</strong>
          <a href="https://tiktok.com/@escapeui_uiac" target="_blank">@escapeui_uiac</a>
        </li>
      </ul>
    </div>
  </div>

  <div class="footer-bottom">
    © 2026 UIAC. All rights reserved.
  </div>
</footer>
`;

document.addEventListener("DOMContentLoaded", () => {
  const navContainer = document.getElementById("navbar-placeholder");
  const footerContainer = document.getElementById("footer-placeholder");

  if (navContainer) navContainer.innerHTML = NAVBAR_HTML;
  if (footerContainer) footerContainer.innerHTML = FOOTER_HTML;

  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((link) => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active-nav");
    }
    if (
      ["yec.html", "iec.html", "poster.html"].includes(currentPage) &&
      link.textContent.includes("Competitions")
    ) {
      link.classList.add("active-nav");
    }
  });
});