import { useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import { ScrollSmoother } from "../plugins/ScrollSmoother";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);
export let smoother: ScrollSmoother;

const Navbar = () => {
  const [isFirstSlide, setIsFirstSlide] = useState(true);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  useEffect(() => {
    smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.7,
      speed: 1.7,
      effects: true,
      autoResize: true,
      ignoreMobileResize: true,
    });

    smoother.scrollTop(0);
    smoother.paused(true);

    const checkScroll = () => {
      const st = smoother
        ? smoother.scrollTop()
        : window.scrollY || document.documentElement.scrollTop;
      setIsFirstSlide(st < 120);
    };

    window.addEventListener("scroll", checkScroll, { passive: true });

    const stTrigger = ScrollTrigger.create({
      trigger: "#landingDiv",
      start: "top top",
      end: "bottom 100px",
      onUpdate: (self) => {
        setIsFirstSlide(self.progress < 0.7);
      },
      onLeave: () => setIsFirstSlide(false),
      onEnterBack: () => setIsFirstSlide(true),
    });

    let links = document.querySelectorAll(".header ul a");
    links.forEach((elem) => {
      let element = elem as HTMLAnchorElement;
      element.addEventListener("click", (e) => {
        if (window.innerWidth > 1024) {
          e.preventDefault();
          let elem = e.currentTarget as HTMLAnchorElement;
          let section = elem.getAttribute("data-href");
          smoother.scrollTo(section, true, "top top");
        }
      });
    });
    window.addEventListener("resize", () => {
      ScrollSmoother.refresh(true);
    });

    return () => {
      window.removeEventListener("scroll", checkScroll);
      stTrigger.kill();
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsProfileOpen(false);
      }
    };
    if (isProfileOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isProfileOpen]);

  return (
    <>
      <div className={`header ${!isFirstSlide ? "header-scrolled" : ""}`}>
        <a
          href="#profile"
          className="navbar-title"
          data-cursor="disable"
          onClick={(e) => {
            e.preventDefault();
            setIsProfileOpen(true);
          }}
          title="Click to view Sujan's Profile Photo"
        >
          <img
            src="/profile.jpg"
            alt="Sujan avatar"
            className="navbar-avatar-thumb"
          />
          <span>MY PROFILE</span>
        </a>
        <a
          href="mailto:sujanartsa1@gmail.com"
          className={`navbar-connect ${!isFirstSlide ? "navbar-connect-hidden" : ""}`}
          data-cursor="disable"
        >
          sujanartsa1@gmail.com
        </a>
        <ul className={!isFirstSlide ? "navbar-links-centered" : ""}>
          <li
            className={`nav-home-item ${isFirstSlide ? "nav-home-hidden" : ""}`}
          >
            <a
              data-href="#landingDiv"
              href="/#"
              onClick={(e) => {
                e.preventDefault();
                if (smoother) {
                  smoother.scrollTo(0, true, "top top");
                } else {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
            >
              <HoverLinks text="HOME" />
            </a>
          </li>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </div>

      {isProfileOpen && (
        <div
          className="profile-modal-backdrop"
          onClick={() => setIsProfileOpen(false)}
        >
          <div
            className="profile-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="profile-modal-close"
              onClick={() => setIsProfileOpen(false)}
              aria-label="Close Profile"
              data-cursor="disable"
            >
              ✕
            </button>

            <div className="profile-modal-image-wrapper">
              <img
                src="/profile.jpg"
                alt="Sujan M S"
                className="profile-modal-image"
              />
              <div className="profile-modal-image-overlay" />
            </div>

            <div className="profile-modal-body">
              <div className="profile-modal-badge">FULL STACK DEVELOPER</div>
              <h3 className="profile-modal-name">Sujan M S</h3>
              <p className="profile-modal-education">
                B.Sc. Software Systems • Kongu Engineering College
              </p>
              <div className="profile-modal-details">
                <span>📍 Tiruppur, Tamil Nadu</span>
                <span>✉️ sujanartsa1@gmail.com</span>
                <span>📞 +91 6385839689</span>
              </div>

              <div className="profile-modal-actions">
                <a
                  href="/profile.jpg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="profile-modal-btn profile-modal-btn-primary"
                  data-cursor="disable"
                >
                  View Full Image ↗
                </a>
                <a
                  href="#contact"
                  className="profile-modal-btn profile-modal-btn-secondary"
                  data-cursor="disable"
                  onClick={() => {
                    setIsProfileOpen(false);
                    smoother?.scrollTo("#contact", true, "top top");
                  }}
                >
                  Contact Me
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
