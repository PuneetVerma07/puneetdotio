import { gsap } from "gsap"

const obj = {
  value: 0,
}

const counter = document.querySelector(".loader-count h2")

console.log(counter.textContent)

gsap.to(obj, {
  value: 100,
  duration: 1.2,
  ease: "none",

  onUpdate: () => {
    counter.textContent = `${Math.round(obj.value)}%`
  },

  onComplete: () => {
    gsap.to(counter, {
      opacity: 0,
      duration: 1.2,
      ease: "power3.out",

      onComplete: () => {
        tl.play();
      }
    })
  }
})

const tl = gsap.timeline({ paused: true })

tl.to(".loader", {
  yPercent: 100,
  opacity: 0,
  duration: 1,
  ease: "power2.out"
})
  .from(".hero-bg img", {
  scale: 1.5,
  duration: 1.23,
  ease: "expo.out"
}, "-=1.1")
  .to(".heading h1", {
  yPercent: 0,
  duration: 1.1,
  ease: "power3.out",
})