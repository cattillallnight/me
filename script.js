const CONFIG = {
  name: "cattillallnight",
  bio: "lowkey fighting hardcore impostor syndrome rn",
  avatar: "avatar.png",
  links: [
    { label: "Youtube", url: "https://www.youtube.com/@thuyquyen2k6" },
    { label: "Poem", url: "https://drive.google.com/file/d/19qn8FAd24J-3vc9CvudpPRv4ON7KnbXI/view?usp=sharing" },
    { label: "Certs_Uni", url: "https://drive.google.com/drive/folders/1yrEmEhvx2jvB9yjEyQDRpDDbl3Jr6bIl?usp=sharing" },
  ],
  socials: {
    instagram: "https://www.instagram.com/cattillallnight/",
    facebook: "https://www.facebook.com/thuy.quyen.492870/?locale=vi_VN",
    github: "https://github.com/cattillallnight",
    linkedin: "https://www.linkedin.com/in/thuy-quyen-tran/",
    discord: "https://discord.gg/wuFgFmzY",
  },
};

// Render
const displayNameEl = document.getElementById("displayName");
const bioEl = document.getElementById("bio");
const avatarEl = document.getElementById("avatar");
const linksEl = document.getElementById("links");

function hydrate(){
  if(CONFIG.name) displayNameEl.textContent = CONFIG.name;
  if(CONFIG.bio) bioEl.textContent = CONFIG.bio;
  if(CONFIG.avatar) avatarEl.src = CONFIG.avatar;

  if(Array.isArray(CONFIG.links)){
    linksEl.innerHTML = "";
    CONFIG.links.forEach(item => {
      if(!item || !item.url) return;
      const a = document.createElement("a");
      a.className = "link-btn";
      a.href = item.url;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = item.label || item.url;
      linksEl.appendChild(a);
    });
  }

  // Socials
  const map = {
    instagram: "ig",
    facebook: "fb",
    github: "gh",
    linkedin: "li",
    discord: "dc",
  };
  Object.entries(map).forEach(([key, id]) => {
    const el = document.getElementById(id);
    if(!el) return;
    const href = CONFIG.socials?.[key];
    if(href && href !== "#"){
      el.href = href;
      el.style.display = "grid";
    } else {
      el.style.display = "none";
    }
  });
}

document.addEventListener("DOMContentLoaded", hydrate);


