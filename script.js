const data = window.PINPLAYER_SITE || {};
document.getElementById("year").textContent = new Date().getFullYear();

if (data.description) document.getElementById("site-description").textContent = data.description;
if (data.version) document.getElementById("site-version").textContent = data.version;
if (data.releaseDate) document.getElementById("site-release-date").textContent = data.releaseDate;
if (data.releaseNotes) document.getElementById("site-release-notes").textContent = data.releaseNotes;

const download = document.getElementById("download");
if (data.downloadUrl && data.downloadUrl.trim()) {
  download.href = data.downloadUrl;
  download.innerHTML = 'アプリをダウンロード <span>→</span>';
  download.target = "_blank";
  download.rel = "noopener noreferrer";
}

if (data.contactEmail && data.contactEmail.trim()) {
  const emailDisplay = document.getElementById("contact-email-display");
  emailDisplay.hidden = false;
  emailDisplay.innerHTML = 'メールでのお問い合わせ：<a href="mailto:' + data.contactEmail + '">' + data.contactEmail + '</a>';
}

const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");
const submit = form.querySelector('button[type="submit"]');
if (!data.contactFormReady) {
  submit.disabled = true;
  submit.textContent = "お問い合わせ受付準備中";
  submit.style.opacity = ".55";
  submit.style.cursor = "not-allowed";
  status.textContent = "現在、お問い合わせフォームは準備中です。受付開始後にこちらから送信できるようになります。";
} else {
  form.addEventListener("submit", event => {
    event.preventDefault();
    status.textContent = "フォームの送信先設定が必要です。READMEの「お問い合わせフォームを使えるようにする」を確認してください。";
  });
}

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.textContent = open ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
  toggle.textContent = "☰";
}));
