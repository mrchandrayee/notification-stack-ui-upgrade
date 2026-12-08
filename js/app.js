const toast = document.getElementById("toast");
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}

// Basic stack: dismiss an individual notification.
document.getElementById("basic-stack").addEventListener("click", event => {
  const close = event.target.closest(".notification-close");
  if (!close) return;
  const card = close.closest(".notification");
  card.classList.add("removing");
  setTimeout(() => {
    card.remove();
    if (!document.querySelector("#basic-stack .notification")) {
      document.getElementById("basic-stack").innerHTML = '<p class="empty">You are all caught up.</p>';
    }
  }, 220);
});

// Premium stack data and active card navigation.
const premiumItems = [
  {icon:"heart", title:"Someone Liked Your Post", text:"Alex liked your photo.", time:"5m ago"},
  {icon:"comment", title:"New Comment", text:"Sarah commented on your post.", time:"8m ago"},
  {icon:"user", title:"New Follower", text:"Mike started following you.", time:"18m ago"}
];
let activeIndex = 0;
function iconMarkup(type) {
  if (type === "heart") return '<div class="notification-icon heart"><svg viewBox="0 0 24 24"><path d="M20.8 8.8c0 4.2-8.8 10-8.8 10s-8.8-5.8-8.8-10A4.8 4.8 0 0 1 12 6.1a4.8 4.8 0 0 1 8.8 2.7Z"/></svg></div>';
  return `<div class="notification-icon ${type}">${type === "user" ? "♙" : "▤"}</div>`;
}
function renderPremium() {
  const item = premiumItems[activeIndex];
  const stage = document.getElementById("premium-stack");
  stage.innerHTML = `
    <article class="stack-card stack-back back-two">${iconMarkup(premiumItems[(activeIndex+2)%3].icon)}<div class="notification-content"><h3>${premiumItems[(activeIndex+2)%3].title}</h3><p>${premiumItems[(activeIndex+2)%3].text}</p></div><button class="notification-close" aria-label="Dismiss notification">×</button></article>
    <article class="stack-card stack-back back-one">${iconMarkup(premiumItems[(activeIndex+1)%3].icon)}<div class="notification-content"><h3>${premiumItems[(activeIndex+1)%3].title}</h3><p>${premiumItems[(activeIndex+1)%3].text}</p></div><button class="notification-close" aria-label="Dismiss notification">×</button></article>
    <article class="stack-card stack-front">${iconMarkup(item.icon)}<div class="notification-content"><h3>${item.title}</h3><p>${item.text}</p></div><time>${item.time}</time><button class="notification-close" aria-label="Dismiss notification">×</button></article>`;
  document.getElementById("stack-count").textContent = `+${Math.max(0,premiumItems.length-1)}`;
  document.querySelectorAll(".dot").forEach((dot,i)=>dot.classList.toggle("active",i===activeIndex));
}
document.getElementById("stack-count").addEventListener("click",()=> {
  activeIndex=(activeIndex+1)%premiumItems.length; renderPremium();
});
document.getElementById("stack-dots").addEventListener("click",event=>{
  const dot=event.target.closest(".dot"); if(!dot)return;
  activeIndex=[...document.querySelectorAll(".dot")].indexOf(dot); renderPremium();
});
document.getElementById("premium-stack").addEventListener("click",event=>{
  const close=event.target.closest(".notification-close"); if(!close)return;
  premiumItems.splice(activeIndex,1);
  if(!premiumItems.length){
    document.getElementById("premium-stack").innerHTML='<p class="empty">You are all caught up.</p>';
    document.getElementById("stack-count").hidden=true;
    document.getElementById("stack-dots").hidden=true;
    return;
  }
  activeIndex%=premiumItems.length;
  renderPremium();
});
renderPremium();
