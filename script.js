if(window.Element&&!Element.prototype.scrollIntoView){Element.prototype.scrollIntoView=function(){};}

"use strict";
const KEY="tousi-bookshelf-v1";
const SEED=[
{id:1,title:"Wings of Fire",author:"A. P. J. Abdul Kalam",pages:180,status:"Finished",rating:5,color:"#a63d2a"},
{id:2,title:"The Alchemist",author:"Paulo Coelho",pages:208,status:"Finished",rating:4,color:"#c98a3d"},
{id:3,title:"Atomic Habits",author:"James Clear",pages:320,status:"Reading",rating:0,color:"#2e5b6e"},
{id:4,title:"Sapiens",author:"Yuval Noah Harari",pages:443,status:"Want to Read",rating:0,color:"#4a6e3a"},
{id:5,title:"Gitanjali",author:"Rabindranath Tagore",pages:104,status:"Finished",rating:5,color:"#6e3a5b"},
{id:6,title:"Deep Work",author:"Cal Newport",pages:304,status:"Want to Read",rating:0,color:"#33526e"}
];
let books;try{books=JSON.parse(localStorage.getItem(KEY))||JSON.parse(JSON.stringify(SEED));}catch(e){books=JSON.parse(JSON.stringify(SEED));}
let editingId=null;
const $=id=>document.getElementById(id);
const STATUS_DOT={"Want to Read":"#8a8a8a","Reading":"#e8b34b","Finished":"#7db35c"};
function save(){try{localStorage.setItem(KEY,JSON.stringify(books));}catch(e){}}
function esc(s){const d=document.createElement("div");d.textContent=s==null?"":String(s);return d.innerHTML;}
function visible(){
  const q=$("search").value.trim().toLowerCase(),st=$("statusFilter").value;
  let list=books.filter(b=>(!st||b.status===st)&&(!q||b.title.toLowerCase().includes(q)||b.author.toLowerCase().includes(q)));
  const s=$("sort").value;
  list.sort((a,b)=>s==="author"?a.author.localeCompare(b.author):s==="rating"?b.rating-a.rating:
    s==="pages"?(b.pages||0)-(a.pages||0):a.title.localeCompare(b.title));
  return list;
}
function render(){
  const list=visible();
  const finished=books.filter(b=>b.status==="Finished").length;
  const reading=books.filter(b=>b.status==="Reading").length;
  const pagesRead=books.filter(b=>b.status==="Finished").reduce((s,b)=>s+(b.pages||0),0);
  $("stats").textContent=books.length+" book(s) on your shelf · "+finished+" finished · "+reading+
    " in progress · "+pagesRead.toLocaleString("en-IN")+" pages read · showing "+list.length;
  $("empty").hidden=list.length>0;
  $("spines").innerHTML=list.map(b=>{
    const h=Math.max(130,Math.min(215,110+(b.pages||150)/2.2));
    return '<div class="spine" data-open="'+b.id+'" tabindex="0" role="button" title="'+esc(b.title)+" by "+esc(b.author)+
      '" style="height:'+h+'px;background:linear-gradient(90deg,'+b.color+','+b.color+'cc 55%,rgba(0,0,0,.35))">'+
      '<span class="st" style="background:'+STATUS_DOT[b.status]+'"></span><span>'+esc(b.title)+"</span></div>";
  }).join("");
  $("cards").innerHTML=list.map(b=>{
    let stars="";
    for(let i=1;i<=5;i++)stars+='<button type="button" data-star="'+i+'" data-id="'+b.id+'" class="'+(i<=b.rating?"on":"")+'" aria-label="Rate '+i+' stars">&#9733;</button>';
    return '<article class="card" id="card-'+b.id+'"><h3>'+esc(b.title)+'</h3>'+
      '<div class="meta">by '+esc(b.author)+(b.pages?" · "+b.pages+" pages":"")+"<br>Status: <b>"+esc(b.status)+"</b></div>"+
      '<div class="stars">'+stars+"</div>"+
      '<div class="row"><button type="button" class="ghost" data-cycle="'+b.id+'">Next status</button>'+
      '<button type="button" class="ghost" data-edit="'+b.id+'">Edit</button>'+
      '<button type="button" class="danger" data-del="'+b.id+'">Delete</button></div></article>';
  }).join("");
}
document.addEventListener("click",e=>{
  const open=e.target.closest("[data-open]"),star=e.target.closest("[data-star]"),
        edit=e.target.closest("[data-edit]"),del=e.target.closest("[data-del]"),cycle=e.target.closest("[data-cycle]");
  if(open){const card=$("card-"+open.dataset.open);
    if(card){card.scrollIntoView({behavior:"smooth",block:"center"});
      card.style.outline="2px solid #e8b34b";setTimeout(()=>card.style.outline="",1600);}}
  if(star){const b=books.find(x=>x.id==star.dataset.id);
    if(b){b.rating=Number(star.dataset.star);save();render();}}
  if(cycle){const b=books.find(x=>x.id==cycle.dataset.cycle);
    if(b){const order=["Want to Read","Reading","Finished"];
      b.status=order[(order.indexOf(b.status)+1)%3];save();render();}}
  if(edit)openForm(books.find(x=>x.id==edit.dataset.edit));
  if(del){const b=books.find(x=>x.id==del.dataset.del);
    if(b&&confirm('Remove "'+b.title+'" from your shelf?')){books=books.filter(x=>x.id!==b.id);save();render();}}
});
function openForm(b){
  editingId=b?b.id:null;
  $("formTitle").textContent=b?"Edit book":"Add book";
  $("fTitle").value=b?b.title:"";$("fAuthor").value=b?b.author:"";
  $("fPages").value=b&&b.pages?b.pages:"";$("fStatus").value=b?b.status:"Want to Read";
  $("fRating").value=b?b.rating:"";$("fColor").value=b?b.color:"#a63d2a";
  $("formErr").textContent="";$("bookForm").classList.add("open");$("fTitle").focus();
  $("bookForm").scrollIntoView({behavior:"smooth"});
}
$("addBtn").onclick=()=>openForm(null);
$("cancelBtn").onclick=()=>$("bookForm").classList.remove("open");
$("bookForm").addEventListener("submit",e=>{
  e.preventDefault();
  const title=$("fTitle").value.trim(),author=$("fAuthor").value.trim();
  const pages=$("fPages").value===""?0:Number($("fPages").value);
  const rating=$("fRating").value===""?0:Number($("fRating").value);
  if(!title)return $("formErr").textContent="Title is required.";
  if(!author)return $("formErr").textContent="Author is required.";
  if(!Number.isInteger(pages)||pages<0||pages>10000)return $("formErr").textContent="Pages must be a whole number up to 10000 (or leave blank).";
  if(!Number.isInteger(rating)||rating<0||rating>5)return $("formErr").textContent="Rating must be a whole number from 0 to 5.";
  if(books.some(b=>b.id!==editingId&&b.title.toLowerCase()===title.toLowerCase()&&b.author.toLowerCase()===author.toLowerCase()))
    return $("formErr").textContent="That book is already on your shelf.";
  const data={title,author,pages,status:$("fStatus").value,rating,color:$("fColor").value};
  if(editingId)Object.assign(books.find(b=>b.id===editingId),data);
  else books.push(Object.assign({id:Date.now()},data));
  save();$("bookForm").classList.remove("open");render();
});
["search","statusFilter","sort"].forEach(id=>$(id).addEventListener("input",render));
render();
