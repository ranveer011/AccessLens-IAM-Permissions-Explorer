const findings = [
 {id:1, initials:"SA",name:"svc-api-production",role:"Service account · Platform",cloud:"AWS",permission:"AdministratorAccess",scope:"All resources · *:*",last:"Never used",risk:"Critical",type:"Excessive",service:true},
 {id:2, initials:"JD",name:"Jordan Davis",role:"Cloud engineer · Engineering",cloud:"Azure",permission:"Owner",scope:"Subscription · Production",last:"3 days ago",risk:"High",type:"Excessive"},
 {id:3, initials:"ML",name:"svc-ml-training",role:"Service account · Data science",cloud:"GCP",permission:"Storage Object Admin",scope:"All storage buckets",last:"104 days ago",risk:"High",type:"Unused",service:true},
 {id:4, initials:"AK",name:"Avery Kim",role:"Developer · Product",cloud:"AWS",permission:"IAMFullAccess",scope:"All IAM resources",last:"12 days ago",risk:"High",type:"Excessive"},
 {id:5, initials:"ST",name:"svc-legacy-reports",role:"Service account · Finance",cloud:"AWS",permission:"S3FullAccess",scope:"All S3 buckets",last:"132 days ago",risk:"Medium",type:"Unused",service:true},
 {id:6, initials:"MP",name:"Morgan Price",role:"Analyst · Operations",cloud:"Azure",permission:"Reader",scope:"Resource group · Shared",last:"Yesterday",risk:"Low",type:"Excessive"},
 {id:7, initials:"NW",name:"svc-nightly-export",role:"Service account · Data",cloud:"GCP",permission:"BigQuery Admin",scope:"All projects",last:"98 days ago",risk:"Medium",type:"Unused",service:true},
 {id:8, initials:"LC",name:"Lee Chen",role:"Administrator · IT",cloud:"AWS",permission:"PowerUserAccess",scope:"All resources",last:"7 days ago",risk:"Critical",type:"Excessive"}
];
const body=document.getElementById("findingsBody"), search=document.getElementById("searchInput");
const riskFilter=document.getElementById("riskFilter"), cloudFilter=document.getElementById("cloudFilter"), typeFilter=document.getElementById("typeFilter");
const empty=document.getElementById("emptyState"), count=document.getElementById("resultCount");
function render(){
 const q=search.value.toLowerCase();
 const rows=findings.filter(f=>(riskFilter.value==="all"||f.risk===riskFilter.value)&&(cloudFilter.value==="all"||f.cloud===cloudFilter.value)&&(typeFilter.value==="all"||f.type===typeFilter.value)&&[f.name,f.role,f.permission,f.cloud].join(" ").toLowerCase().includes(q));
 body.innerHTML=rows.map(f=>`<tr><td><input class="row-check" type="checkbox" aria-label="Select ${f.name}" data-id="${f.id}"></td><td><div class="identity-cell"><span class="identity-avatar ${f.service?"service":""}">${f.initials}</span><span><b>${f.name}</b><small>${f.role}</small></span></div></td><td><span class="cloud-tag"><i class="cloud-dot ${f.cloud.toLowerCase()}"></i>${f.cloud}</span></td><td><span class="permission-name">${f.permission}<small>${f.scope}</small></span></td><td>${f.last}</td><td><span class="risk ${f.risk.toLowerCase()}">${f.risk}</span></td><td><span class="type-tag">${f.type}</span></td><td><button class="row-action" data-detail="${f.id}" aria-label="View details for ${f.name}">⋯</button></td></tr>`).join("");
 empty.hidden=rows.length!==0; count.textContent=`Showing ${rows.length} of 24 findings`;
 document.getElementById("selectAll").checked=false;
}
[search,riskFilter,cloudFilter,typeFilter].forEach(el=>el.addEventListener(el===search?"input":"change",render));
document.getElementById("selectAll").addEventListener("change",e=>document.querySelectorAll(".row-check").forEach(c=>c.checked=e.target.checked));
document.getElementById("clearFilters").addEventListener("click",()=>{search.value="";riskFilter.value=cloudFilter.value=typeFilter.value="all";render()});
let toastTimer;
function toast(message){const t=document.getElementById("toast");t.textContent=message;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2600)}
function showModal(title,text,confirm="Continue"){document.getElementById("modalTitle").textContent=title;document.getElementById("modalText").textContent=text;document.getElementById("confirmModal").textContent=confirm;document.getElementById("modalBackdrop").hidden=false}
function closeModal(){document.getElementById("modalBackdrop").hidden=true}
["modalClose","cancelModal"].forEach(id=>document.getElementById(id).addEventListener("click",closeModal));
document.getElementById("modalBackdrop").addEventListener("click",e=>{if(e.target.id==="modalBackdrop")closeModal()});
document.getElementById("reviewBtn").addEventListener("click",()=>showModal("Start an access review?","Create a review campaign to validate selected permissions with their owners.","Create review"));
document.getElementById("newReviewBtn").addEventListener("click",()=>showModal("Create a review campaign","Choose a team and reviewers to validate current access.","Create campaign"));
document.getElementById("confirmModal").addEventListener("click",()=>{closeModal();toast("Review campaign created in this prototype.")});
document.getElementById("exportBtn").addEventListener("click",()=>{
 const header=["Identity","Role","Cloud","Permission","Scope","Last used","Risk","Finding type"];
 const csv=[header,...findings.map(f=>[f.name,f.role,f.cloud,f.permission,f.scope,f.last,f.risk,f.type])].map(row=>row.map(v=>`"${String(v).replaceAll('"','""')}"`).join(",")).join("\n");
 const blob=new Blob([csv],{type:"text/csv"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="accesslens-permission-findings.csv";a.click();URL.revokeObjectURL(url);toast("Report exported as CSV.");
});
body.addEventListener("click",e=>{const btn=e.target.closest("[data-detail]");if(btn){const f=findings.find(x=>x.id===Number(btn.dataset.detail));showModal(f.name,`${f.permission} · ${f.scope}. Risk: ${f.risk}. Last used: ${f.last}. Suggested action: validate business need, then reduce scope or revoke if no longer required.`,"Mark for review")}});
document.querySelectorAll("[data-action]").forEach(b=>b.addEventListener("click",()=>{typeFilter.value=b.dataset.action==="stale"?"Unused":"Excessive";riskFilter.value=b.dataset.action==="critical"?"Critical":"all";render();toast("Findings filtered to the recommended action.")}));
document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.page)));
document.querySelectorAll("[data-goto]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.goto)));
function navigate(page){
 const pages={overview:"overviewPage",permissions:"permissionsPage",reviews:"reviewsPage",identities:"genericPage",policies:"genericPage",integrations:"genericPage"};
 document.querySelectorAll(".page").forEach(p=>p.hidden=true);document.getElementById(pages[page]||"genericPage").hidden=false;
 document.querySelectorAll(".nav-item").forEach(n=>n.classList.toggle("active",n.dataset.page===page));
 const title=page.charAt(0).toUpperCase()+page.slice(1);document.getElementById("crumb").textContent=title;
 if(["identities","policies","integrations"].includes(page)){document.getElementById("genericTitle").textContent=title;document.getElementById("genericHeading").textContent=title+" workspace";}
 document.getElementById("sidebar").classList.remove("open");window.scrollTo({top:0,behavior:"smooth"});
}
document.getElementById("mobileMenu").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
document.getElementById("guideLink").addEventListener("click",e=>{e.preventDefault();showModal("Least-privilege guide","Grant only the actions and resources an identity needs. Review privileged roles regularly, remove unused permissions, and validate changes with resource owners.","Got it")});
render();