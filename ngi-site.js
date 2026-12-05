(() => {
  "use strict";
  const nav=document.querySelector(".ngi-nav"), toggle=nav?.querySelector(".menu-toggle"), links=nav?.querySelector(".nav-links");
  if(nav&&toggle&&links){
    const groups=[...nav.querySelectorAll(".ngi-nav-group")];
    const mobile=window.matchMedia("(max-width: 960px)");
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
    let motion=null;
    const duration=420;
    function closeGroups(){groups.forEach(g=>g.open=false);}
    function cancelMotion(){if(motion){motion.onfinish=null;motion.cancel();motion=null;}links.classList.remove("ngi-menu-motion");}
    function resetNav(){cancelMotion();toggle.setAttribute("aria-expanded","false");links.classList.remove("open");links.inert=mobile.matches;closeGroups();}
    function setMenu(open){
      const wasOpen=toggle.getAttribute("aria-expanded")==="true";
      if(!mobile.matches){resetNav();return;}
      if(wasOpen===open)return;
      const visible=links.classList.contains("open");
      const current=visible?links.getBoundingClientRect().height:0;
      const currentOpacity=visible?getComputedStyle(links).opacity:"0";
      const currentPadding=visible?getComputedStyle(links).paddingBottom:"0px";
      cancelMotion();
      toggle.setAttribute("aria-expanded",String(open));
      links.inert=!open;
      if(reduced.matches||typeof links.animate!=="function"){
        links.classList.toggle("open",open);
        if(!open)closeGroups();
        return;
      }
      links.classList.add("open");
      const natural=links.getBoundingClientRect().height;
      const padding=getComputedStyle(links).paddingBottom;
      links.classList.add("ngi-menu-motion");
      const active=links.animate([
        {height:current+"px",opacity:currentOpacity,paddingBottom:currentPadding},
        {height:(open?natural:0)+"px",opacity:open?1:0,paddingBottom:open?padding:"0px"}
      ],{duration,easing:"cubic-bezier(0.4,0,0.2,1)",fill:"both"});
      motion=active;
      active.onfinish=()=>{
        if(motion!==active)return;
        motion=null;
        if(!open){links.classList.remove("open");closeGroups();}
        links.classList.remove("ngi-menu-motion");
        active.cancel();
      };
    }
    function closeNav(){if(mobile.matches)setMenu(false);else closeGroups();}
    toggle.addEventListener("click",()=>setMenu(toggle.getAttribute("aria-expanded")!=="true"));
    groups.forEach(g=>g.addEventListener("toggle",()=>{if(g.open)groups.forEach(other=>{if(other!==g)other.open=false;});}));
    links.addEventListener("click",e=>{if(e.target.closest("a"))closeNav();});
    document.addEventListener("click",e=>{if(!nav.contains(e.target))closeNav();});
    document.addEventListener("keydown",e=>{if(e.key==="Escape"&&(toggle.getAttribute("aria-expanded")==="true"||groups.some(g=>g.open))){const active=groups.find(g=>g.open);closeNav();if(mobile.matches)toggle.focus();else active?.querySelector("summary")?.focus();}});
    mobile.addEventListener("change",resetNav);
    reduced.addEventListener("change",()=>{if(motion){const open=toggle.getAttribute("aria-expanded")==="true";cancelMotion();links.classList.toggle("open",open);if(!open)closeGroups();}});
    resetNav();
  }
  // The organizer entry is intentionally omitted from public navigation.
  const isLiveLink = a => {
    try { const u = new URL(a.getAttribute("href"), location.href);
      return u.origin === location.origin && /^\/live-session(?:\/index\.html|\/)?$/.test(u.pathname);
    } catch { return false; }
  };
  document.querySelectorAll(".ngi-nav a[href]").forEach(a => {
    if (isLiveLink(a)) a.remove();
  });
  const logo = document.querySelector(".site-header .brand-logo, .brand-logo");
  if (logo && !/^\/live-session(?:\/index\.html|\/)?$/.test(location.pathname)) {
    let taps = 0, firstTap = 0;
    logo.addEventListener("click", event => {
      const now = Date.now();
      if (!firstTap || now - firstTap > 6000) { firstTap = now; taps = 0; }
      taps++;
      if (taps >= 5) {
        event.preventDefault();
        taps = 0; firstTap = 0;
        try { sessionStorage.setItem("ngi-live-logo-entry", "1"); } catch {} 
        location.assign("/live-session/?v=ngi-live-20261205-2");
      }
    });
  }
  const hero=document.querySelector(".ngi-empowering-hero");
  if(hero){
    const slides=[...hero.querySelectorAll("[data-ngi-slide]")], controls=hero.querySelector(".ngi-hero-controls"), pause=hero.querySelector("[data-hero-pause]");
    if(slides.length>1&&controls&&pause){
      let index=0, timer, playing=false, hovering=false;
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
