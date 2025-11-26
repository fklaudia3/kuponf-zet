const password = "Áki32";
const loginBtn = document.getElementById("loginBtn");

loginBtn.onclick = () => {
  const input = document.getElementById("passwordInput").value;
  if (input === password) {
    document.getElementById("login-screen").style.display = "none";
    document.getElementById("coupon-screen").style.display = "block";
  } else {
    document.getElementById("wrongPass").style.display = "block";
  }
};

const coupons = [
  "Masszázs",
  "Általad választott kedvenc ételed elkészítem",
  "Reggeli az ágyban",
  "1 óra teljes kényeztetés ami csak rólad szól",
  "Meglepetés közös élmény",
  "2 perces önbizalom boost",
  "Általad választott póz",
  "Reggeli kényeztetés",
  "1 szabadon választható kérés"
];

const container = document.getElementById("couponList");
let saved = JSON.parse(localStorage.getItem("redeemedCoupons") || "{}");

function render() {
  container.innerHTML = "";
  coupons.forEach((c, i) => {
    const div = document.createElement("div");
    div.className = "coupon";

    const text = document.createElement("span");
    text.textContent = c;

    const btn = document.createElement("button");
    btn.className = "redeem";
    btn.textContent = saved[i] ? "Beváltva ✔️" : "Beváltom";

    if (saved[i]) btn.style.background = "#444";

    btn.onclick = () => {
      saved[i] = true;
      localStorage.setItem("redeemedCoupons", JSON.stringify(saved));
      render();
    };

    div.appendChild(text);
    div.appendChild(btn);
    container.appendChild(div);
  });
}

render();
