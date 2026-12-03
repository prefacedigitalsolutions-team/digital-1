/* =====================================
1. NAVBAR MOBILE TOGGLE
===================================== */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {

        navMenu.classList.toggle("show");
        menuToggle.classList.toggle("active");

        const isOpen = navMenu.classList.contains("show");
        menuToggle.setAttribute("aria-expanded", isOpen);

    });

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            navLinks.forEach(item => {
                item.classList.remove("active");
            });

            link.classList.add("active");

            navMenu.classList.remove("show");
            menuToggle.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

    document.querySelectorAll(".nav-menu .social-link").forEach(social => {

        social.addEventListener("click", () => {

            navMenu.classList.remove("show");
            menuToggle.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


/* hero section start  */

const heroVideo = document.querySelector(".hero-video");

if (heroVideo) {

    heroVideo.play().catch(() => {

        console.log("Video autoplay could not start.");

    });

}


/* About + service  */

const revealElements = document.querySelectorAll(
    ".reveal, .service-reveal"
);

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");
                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );

    revealElements.forEach(element => {

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach(element => {

        element.classList.add("active");

    });

}


/* =====================================
4. MAGNETIC BUTTON HOVER
===================================== */

document.querySelectorAll(".magnetic-btn").forEach(btn => {

    btn.addEventListener("mousemove", e => {

        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.2;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.2;

        btn.style.transform = `translate(${x}px, ${y}px)`;

    });

    btn.addEventListener("mouseleave", () => {

        btn.style.transform = "translate(0px, 0px)";

    });

});


// footer section start

/* BACK TO TOP BUTTON */

const backToTop = document.getElementById("backToTop");

if (backToTop) {
    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}



//contact section start
(() => {
  const contactSec = document.getElementById('contact');
  if (!contactSec) return;

  const contactIo = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-inview');
        contactIo.disconnect();
      }
    },
    { threshold: 0.14 }
  );

  contactIo.observe(contactSec);
})();










// service section start

(() => {
  const sec = document.getElementById('portfolio-showcase');
  if (!sec) return;

  const io = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-inview');
        io.disconnect();
      }
    },
    { threshold: 0.12 }
  );
  io.observe(sec);

  const aura = document.getElementById('pfTypeAura');
  if (!aura) return;

  let rafId = null;
  let lastX = 0;
  let lastY = 0;

  const updatePos = () => {
    aura.style.left = `${lastX}px`;
    aura.style.top = `${lastY}px`;
    rafId = null;
  };

  sec.addEventListener(
    'mousemove',
    (e) => {
      const rect = sec.getBoundingClientRect();
      lastX = e.clientX - rect.left;
      lastY = e.clientY - rect.top;
      if (!rafId) {
        rafId = requestAnimationFrame(updatePos);
      }
    },
    { passive: true }
  );
})();



// service website section start

(() => {
  const sec = document.getElementById('portfolio-work');
  if (!sec) return;

  const io = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-inview');
        io.disconnect();
      }
    },
    { threshold: 0.1 }
  );

  io.observe(sec);
})();