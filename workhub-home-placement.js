/* ALSAT homepage only: move the existing WorkHub card, preserving its link and localized content. */
(()=>{"use strict";
if(document.body.dataset.site!=="alsat")return;
const home=document.getElementById("home-content");if(!home)return;
function feature(){
 const hero=home.querySelector("section.hero"),link=home.querySelector('#demos .demo-card a[href^="/taskbook/premium/workhub/"]');
 if(!hero||!link||hero.querySelector(".hero-workhub-card"))return;
 const card=link.closest(".demo-card");if(!card)return;
 const aside=document.createElement("aside");aside.className="hero-workhub-card";
 aside.append(card);hero.append(aside);hero.classList.add("hero-workhub");
}
feature();new MutationObserver(feature).observe(home,{childList:true});
})();