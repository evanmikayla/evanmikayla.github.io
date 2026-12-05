// Current year in the footer, and show the resume link once resume.pdf has been added.
document.querySelectorAll(".year").forEach((el) => (el.textContent = new Date().getFullYear()));

const resumeLink = document.getElementById("resume-link");
if (resumeLink && location.protocol.startsWith("http")) {
  fetch("resume.pdf", { method: "HEAD" })
    .then((r) => { if (r.ok) resumeLink.hidden = false; })
    .catch(() => {});
}
