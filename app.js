const $ = (s) => document.querySelector(s);
const KEY = "rootcycle_history";
function loadHistory() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(data) ? data : [];
  } catch (e) { return []; }
}
function saveHistory(list) {
  try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {}
}
let records = loadHistory();

function showHistory() {
  $("#history").replaceChildren(...records.map((r) => {
    const li = document.createElement("li");
    li.textContent = `${r.waste} kg waste → ${r.compost} kg compost`;
    return li;
  }));
  $("#historyBox").hidden = records.length === 0;
}

$("#calc").addEventListener("submit", (e) => {
  e.preventDefault();
  const text = $("#amount").value.trim().replace(",", ".");
  const waste = Number(text);
  const result = $("#result");
  const valid = text !== "" && Number.isFinite(waste) && waste > 0;
  result.classList.toggle("error", !valid);
  if (!valid) {
    result.textContent = "Please enter a number greater than zero.";
    return;
  }
  const compost = Number((waste * 0.4).toFixed(2));
  result.textContent = `Estimated compost: ${compost} kg (estimate only)`;
  records = [{ waste, compost }, ...records].slice(0, 3);
  saveHistory(records);
  showHistory();
});
$("#clearBtn").addEventListener("click", () => {
  records = [];
  saveHistory(records);
  showHistory();
});
showHistory();

$("#guideBtn").addEventListener("click", (e) => {
  const guide = $("#guide");
  guide.hidden = !guide.hidden;
  e.target.setAttribute("aria-expanded", !guide.hidden);
  e.target.textContent = guide.hidden ? "Learn More →" : "Show Less ↑";
});

const messages = {
  producer: "Hello RootCycle, I produce plant waste and I would like to join the network.",
  farmer: "Hello RootCycle, I need compost and I would like to join the network."
};
document.querySelectorAll("[data-role]").forEach((a) => {
  a.href = `https://wa.me/${CONFIG.phone}?text=${encodeURIComponent(messages[a.dataset.role])}`;
});

$("#mailLink").href = $("#footMail").href = `mailto:${CONFIG.email}`;
$("#mailLink span").textContent = CONFIG.email;
$("#phoneLink").href = `tel:+${CONFIG.phone}`;
$("#phoneLink span").textContent = `+${CONFIG.phone}`;
$("#address").textContent = CONFIG.address;

const menu = $(".menu"), nav = $("nav");
menu.addEventListener("click", () => menu.setAttribute("aria-expanded", nav.classList.toggle("open")));
nav.addEventListener("click", (e) => {
  if (e.target.closest("a")) { nav.classList.remove("open"); menu.setAttribute("aria-expanded", false); }
});
const observer = new IntersectionObserver((entries) => {
  entries.filter((x) => x.isIntersecting).forEach((x) => {
    document.querySelectorAll("nav a:not(.btn)").forEach((a) =>
      a.classList.toggle("active", a.hash === "#" + x.target.id));
  });
}, { rootMargin: "-30% 0px -60% 0px" });
document.querySelectorAll("main section[id]").forEach((s) => observer.observe(s));
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const reveal = new IntersectionObserver((items) => {
    items.filter((i) => i.isIntersecting).forEach((i) => {
      i.target.classList.remove("wait");
      reveal.unobserve(i.target);
    });
  });
  document.querySelectorAll("main section:not(#home)").forEach((s) => {
    s.classList.add("wait");
    reveal.observe(s);
  });
}
