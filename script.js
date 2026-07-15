const btn=document.getElementById("open");
const surat=document.getElementById("surat");

btn.addEventListener("click",()=>{
surat.classList.remove("hidden");
btn.style.display="none";
window.scrollTo({
top:surat.offsetTop,
behavior:"smooth"
});
});

function peluk(){
alert("🫂 Peluk virtual buat sayang. Semoga setelah baca ini semuanya jadi lebih baik ya. 🤍");
}