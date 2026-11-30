"use strict";
(() => {
  const sections = [
    {id:"dashboard",label:"Dashboard",description:"The dashboard, including its real scroll positions and add-title screens.",shots:[["dashboard","Main dashboard"],["dashboard-scrolled","Dashboard · scrolled"],["dashboard-rows","Dashboard · poster rows"],["dashboard-add-movie","Add a movie"],["dashboard-add-series","Add a series"]]},
    {id:"calendar",label:"Calendar",description:"Upcoming episodes and movie releases in the native calendar screen.",shots:[["calendar","Calendar"]]},
    {id:"sabnzbd",label:"SABnzbd",description:"Download queue, statistics, options and news-server settings.",shots:[["sabnzbd","Queue"],["sabnzbd-stats","Statistics"],["sabnzbd-options","Options"],["sabnzbd-servers","News servers"]]},
    {id:"radarr",label:"Radarr",description:"Movie library, item detail, queue, interactive releases, history and server status.",shots:[["radarr","Library"],["radarr-detail","Movie detail"],["radarr-queue","Queue"],["radarr-releases","Interactive search"],["radarr-history","History"],["radarr-system","System"],["radarr-jump","Library · quick jump"]]},
    {id:"sonarr",label:"Sonarr",description:"Series library, series detail, season and episode views.",shots:[["sonarr","Library"],["sonarr-series","Series detail"],["sonarr-season","Season episodes"],["sonarr-jump","Library · quick jump"]]},
    {id:"seerr",label:"Seerr",description:"Discovery, pending requests and the season picker.",shots:[["seerr","Discover"],["seerr-requests","Requests"],["seerr-season-picker","Request · season picker"]]},
    {id:"pihole",label:"Pi-hole",description:"Query totals, blocking status, history chart, top domains and clients.",shots:[["pihole","Overview"]]},
    {id:"sites",label:"My sites",description:"The custom local-sites screen, shown with fictional example addresses.",shots:[["sites","My sites"]]},
    {id:"settings",label:"Settings",description:"Service configuration, online-list options and About information.",shots:[["settings","Settings overview"],["settings-service","Service settings"],["online-lists","Online lists"],["online-lists-buttons","Online lists · controls"],["online-lists-country","Age-rating country"],["about","About BrewDash"]]},
    {id:"search",label:"Search",description:"The native search results and on-screen keyboard.",shots:[["search","Search results"],["keyboard","On-screen keyboard"]]},
    {id:"rail",label:"Navigation",description:"The native side navigation rail.",shots:[["rail","Navigation rail"]]}
  ];
  const byId = id => document.getElementById(id);
  let sectionIndex = 0;
  let shotIndex = 0;
  const nav = byId("section-nav");

  function currentSection(){return sections[sectionIndex]}
  function currentShot(){return currentSection().shots[shotIndex]}

  function renderNav(){
    nav.replaceChildren();
    sections.forEach((section,index)=>{
      const button=document.createElement("button");
      button.type="button";
      button.className="section-button"+(index===sectionIndex?" active":"");
      button.textContent=section.label;
      button.setAttribute("aria-current",index===sectionIndex?"page":"false");
      button.addEventListener("click",()=>{sectionIndex=index;shotIndex=0;render()});
      nav.append(button);
    });
  }

  function render(){
    const section=currentSection();
    const shot=currentShot();
    const image=byId("screen-image");
    image.src="./assets/"+shot[0]+".png";
    image.alt="BrewDash native application screenshot: "+section.label+" — "+shot[1];
    byId("screen-title").textContent=section.label;
    byId("screen-description").textContent=section.description;
    byId("screen-count").textContent=(shotIndex+1)+" / "+section.shots.length;
    byId("screen-filename").textContent=shot[0]+".png";
    byId("shot-name").textContent=shot[1];
    byId("previous").disabled=shotIndex===0;
    byId("next").disabled=shotIndex===section.shots.length-1;
    byId("previous").style.opacity=shotIndex===0?".45":"1";
    byId("next").style.opacity=shotIndex===section.shots.length-1?".45":"1";
    renderNav();
  }

  function stepShot(delta){
    const next=shotIndex+delta;
    if(next>=0&&next<currentSection().shots.length){shotIndex=next;render()}
  }
  function stepSection(delta){
    const next=sectionIndex+delta;
    if(next>=0&&next<sections.length){sectionIndex=next;shotIndex=0;render()}
  }
  function handleKey(key){
    if(key==="left")stepShot(-1);
    else if(key==="right"||key==="ok")stepShot(1);
    else if(key==="up")stepSection(-1);
    else if(key==="down")stepSection(1);
    else if(key==="back"){if(shotIndex>0){shotIndex=0;render()}else{sectionIndex=0;shotIndex=0;render()}}
    else if(key==="home"){sectionIndex=0;shotIndex=0;render()}
  }

  document.querySelectorAll("[data-key]").forEach(button=>{
    button.addEventListener("click",()=>handleKey(button.dataset.key));
  });
  byId("previous").addEventListener("click",()=>stepShot(-1));
  byId("next").addEventListener("click",()=>stepShot(1));
  document.addEventListener("keydown",event=>{
    const map={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down",Enter:"ok"," ":"ok",Escape:"back",Backspace:"back",Home:"home"};
    const key=map[event.key];
    if(key){event.preventDefault();handleKey(key)}
  });
  byId("screen-image").addEventListener("click",()=>stepShot(1));
  render();
})();
