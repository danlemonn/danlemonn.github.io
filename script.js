const text = "Aspiring Web Developer | IT Student";
const typing = document.querySelector(".typing");
let i = 0;

function type() {
  if (i < text.length) {
    typing.textContent += text.charAt(i);
    i++;
    setTimeout(type, 80);
  }
}
type();


const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

document.querySelectorAll(".animate").forEach(el => observer.observe(el));


const toggle = document.getElementById("theme-toggle");
const body = document.body;

if (localStorage.getItem("theme") === "light") {
  body.classList.add("light");
}

toggle.onclick = () => {
  body.classList.toggle("light");
  localStorage.setItem("theme", body.classList.contains("light") ? "light" : "dark");
};




const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;
    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});




const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", e => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});

document.addEventListener("mousedown", () => {
  cursor.style.transform = "translate(-50%, -50%) scale(1.6)";
});

document.addEventListener("mouseup", () => {
  cursor.style.transform = "translate(-50%, -50%) scale(1)";
});






const magneticElements = document.querySelectorAll(
  ".btn, .navbar a, .project-card"
);

magneticElements.forEach(el => {
  el.classList.add("magnetic");

  el.addEventListener("mousemove", e => {
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    el.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
  });

  el.addEventListener("mouseleave", () => {
    el.style.transform = "translate(0, 0)";
  });
});





const cursorText = document.querySelector(".cursor-text");


document.addEventListener("mousemove", e => {
  cursorText.style.left = e.clientX + "px";
  cursorText.style.top = e.clientY + "px";
});


function showCursorText(text) {
  cursorText.textContent = text;
  cursorText.style.opacity = "1";
  cursorText.style.transform = "translate(-50%, -50%) scale(1)";
}

function hideCursorText() {
  cursorText.style.opacity = "0";
  cursorText.style.transform = "translate(-50%, -50%) scale(0)";
}


document.querySelectorAll(".btn, .navbar a").forEach(el => {
  
  el.addEventListener("mouseleave", hideCursorText);
});

document.querySelectorAll(".project-card").forEach(el => {
 
  el.addEventListener("mouseleave", hideCursorText);
});






window.addEventListener("load", () => {
  const intro = document.querySelector(".intro");

  setTimeout(() => {
    intro.classList.add("hide");
  }, 2000);

  setTimeout(() => {
    intro.style.display = "none";
  }, 3200);
});
