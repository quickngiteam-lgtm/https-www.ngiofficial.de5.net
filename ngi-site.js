(() => {
  "use strict";
  const nav=document.querySelector(".ngi-nav"), toggle=nav?.querySelector(".menu-toggle"), links=nav?.querySelector(".nav-links");
  if(nav&&toggle&&links){
    const groups=[...nav.querySelectorAll(".ngi-nav-group")];
    function closeNav(){toggle.setAttribute("aria-expanded","false");links.classList.remove("open");groups.forEach(g=>g.open=false);}
    toggle.addEventListener("click",()=>{const open=toggle.getAttribute("aria-expanded")!=="true";if(open){toggle.setAttribute("aria-expanded","true");links.classList.add("open");}else closeNav();});
    groups.forEach(g=>g.addEventListener("toggle",()=>{if(g.open)groups.forEach(other=>{if(other!==g)other.open=false;});}));
    links.addEventListener("click",e=>{if(e.target.closest("a"))closeNav();});
    document.addEventListener("click",e=>{if(!nav.contains(e.target))closeNav();});
    document.addEventListener("keydown",e=>{if(e.key==="Escape"&&(links.classList.contains("open")||groups.some(g=>g.open))){const active=groups.find(g=>g.open);closeNav();if(toggle.getClientRects().length)toggle.focus();else active?.querySelector("summary")?.focus();}});
  }
  const hero=document.querySelector(".ngi-empowering-hero");
  if(hero){
    const slides=[...hero.querySelectorAll("[data-ngi-slide]")], controls=hero.querySelector(".ngi-hero-controls"), pause=hero.querySelector("[data-hero-pause]");
    if(slides.length>1&&controls&&pause){
      let index=0, timer, playing=!window.matchMedia("(prefers-reduced-motion: reduce)").matches, hovering=false;
      function show(n){index=(n+slides.length)%slides.length;slides.forEach((slide,i)=>slide.hidden=i!==index);}
      function schedule(){clearInterval(timer);if(playing&&!hovering&&!document.hidden)timer=setInterval(()=>show(index+1),6500);}
      function update(){pause.textContent=playing?"Pause":"Play";pause.setAttribute("aria-label",playing?"Pause slideshow":"Play slideshow");schedule();}
      controls.hidden=false;
      hero.querySelector("[data-hero-prev]").addEventListener("click",()=>{show(index-1);schedule();});
      hero.querySelector("[data-hero-next]").addEventListener("click",()=>{show(index+1);schedule();});
      pause.addEventListener("click",()=>{playing=!playing;update();});
      hero.addEventListener("mouseenter",()=>{hovering=true;schedule();});
      hero.addEventListener("mouseleave",()=>{hovering=false;schedule();});
      document.addEventListener("visibilitychange",schedule);
      show(0);update();
    }
  }
  // Volunteer applications remain unavailable until the dedicated registration backend is connected.
  const form=document.getElementById("volunteer-form");
  if(form)form.addEventListener("submit",e=>e.preventDefault());
})();
