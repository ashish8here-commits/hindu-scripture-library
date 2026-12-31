
import{createClient}from"https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";
import DOMPurify from "https://cdn.jsdelivr.net/npm/dompurify@3.2.6/+esm";
const sb=createClient("https://kkwhudsghnyfwotyyjiy.supabase.co","sb_publishable_l_D_xbYG3qgO9oYWs7GhMA_MVwyrH42",{auth:{detectSessionInUrl:false,persistSession:false,autoRefreshToken:true}});
const $=id=>document.getElementById(id);let user=null;
const ADMIN_INACTIVITY_TIMEOUT_MS=30*60*1000;let adminInactivityTimer=null;function resetAdminInactivityTimer(){if($("dashboard").classList.contains("hidden"))return;clearTimeout(adminInactivityTimer);adminInactivityTimer=setTimeout(async()=>{await sb.auth.signOut();user=null;$("dashboard").classList.add("hidden");$("loginPanel").classList.remove("hidden");$("loginMessage").textContent="You were signed out after 30 minutes of inactivity. Please sign in again.";},ADMIN_INACTIVITY_TIMEOUT_MS);}["pointerdown","keydown","touchstart","scroll"].forEach(eventName=>window.addEventListener(eventName,resetAdminInactivityTimer,{passive:true}));

function msg(t){$("message").textContent=t}function slugify(t){return t.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}
$("title").addEventListener("input",()=>{if(!$("articleId").value)$("slug").value=slugify($("title").value)});
document.querySelectorAll("[data-cmd]").forEach(b=>b.onclick=()=>{document.execCommand(b.dataset.cmd,false,null);$("content").focus()});
document.querySelectorAll("[data-block]").forEach(b=>b.onclick=()=>{document.execCommand("formatBlock",false,b.dataset.block);$("content").focus()});
$("linkBtn").onclick=()=>{const u=prompt("Enter link URL");if(u)document.execCommand("createLink",false,u)};
$("imageBtn").onclick=()=>{const u=prompt("Enter image URL");if(u)document.execCommand("insertImage",false,u)};
$("login").onclick=async()=>{const{data,error}=await sb.auth.signInWithPassword({email:$("email").value,password:$("password").value});if(error){$("loginMessage").textContent=error.message;return}await init(data.user)};
$("forgotPassword").onclick=async()=>{
 const email=$("email").value.trim();
 if(!email){$("loginMessage").textContent="Enter your administrator email address first.";return}
 $("forgotPassword").disabled=true;
 const{error}=await sb.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname});
 $("forgotPassword").disabled=false;
 $("loginMessage").textContent=error?error.message:"If an account exists for that email, a password-reset link has been sent. Check your inbox and spam folder.";
};
$("savePassword").onclick=async()=>{
 const {data:{session}}=await sb.auth.getSession();
 if(!session){$("resetMessage").textContent="Your password-reset session is missing or expired. Request a new reset email and open its link in this browser.";return}
 const password=$("newPassword").value,confirmPassword=$("confirmPassword").value;
 if(password.length<8){$("resetMessage").textContent="Use a password with at least 8 characters.";return}
 if(password!==confirmPassword){$("resetMessage").textContent="The passwords do not match.";return}
 $("savePassword").disabled=true;
 const{error}=await sb.auth.updateUser({password});
 $("savePassword").disabled=false;
 if(error){$("resetMessage").textContent=error.message;return}
 $("resetMessage").textContent="Password updated. Please sign in with your new password.";
 await sb.auth.signOut();
 $("resetPanel").classList.add("hidden");
 $("loginPanel").classList.remove("hidden");
 $("password").value="";
 $("loginMessage").textContent="Your password has been changed. Sign in again.";
};
$("logout").onclick=async()=>{await sb.auth.signOut();location.reload()};
$("refreshUsers").onclick=loadRegisteredUsers;$("refreshActivity").onclick=loadAdminActivity;const loadedAdminViews=new Set(["overview"]);function loadAdminView(view){if(loadedAdminViews.has(view))return;loadedAdminViews.add(view);if(view==="scriptures")void loadScriptureAdmin();else if(view==="reader-opinions")void loadReaderOpinions();else if(view==="my-opinions")void loadList();else if(view==="users")void loadRegisteredUsers();else if(view==="activity")void loadAdminActivity()}function showAdminView(view,addHistory=true){if(!document.querySelector(`[data-admin-section="${view}"]`))return;const current=history.state?.adminPage?history.state.adminView:null;if(addHistory&&current!==view)history.pushState({...history.state,adminPage:true,adminView:view},"",location.href);document.querySelectorAll("[data-admin-section]").forEach(s=>s.classList.toggle("hidden",s.dataset.adminSection!==view));document.querySelectorAll("[data-admin-view]").forEach(b=>{const active=b.dataset.adminView===view;b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active))});loadAdminView(view)}window.addEventListener("popstate",event=>{if(event.state?.adminPage&&event.state.adminView)showAdminView(event.state.adminView,false)});document.querySelectorAll("[data-admin-view]").forEach(b=>b.addEventListener("click",()=>showAdminView(b.dataset.adminView)));document.querySelectorAll("[data-go-view]").forEach(b=>b.addEventListener("click",()=>showAdminView(b.dataset.goView)));
$("userSearch").addEventListener("input",()=>renderRegisteredUsers(lastRegisteredUsers));
let lastRegisteredUsers=[];
function renderRegisteredUsers(rows){const term=$("userSearch").value.trim().toLowerCase();const filtered=(rows||[]).filter(x=>String(x.email||"").toLowerCase().includes(term)||String(x.display_name||"").toLowerCase().includes(term));$("registeredUsersList").innerHTML=filtered.map(x=>`<div class="article-row"><div><strong>${safe(x.display_name||"Registered User")}</strong><div class="muted">${safe(x.email||"Email unavailable")} · ${safe(x.account_type||"Registered User")}</div><div class="muted">Registered ${x.created_at?new Date(x.created_at).toLocaleString():"date unavailable"}</div></div><div>${x.account_type==="Administrator"?'<span class="muted">Protected administrator account</span>':`<button class="btn danger" data-delete-user="${safe(x.user_id)}" data-user-email="${safe(x.email||"this account")}">Delete account</button>`}</div></div>`).join("")||"No matching registered users.";document.querySelectorAll("[data-delete-user]").forEach(b=>b.onclick=()=>deleteRegisteredUser(b.dataset.deleteUser,b.dataset.userEmail));}
async function loadRegisteredUsers(){$("registeredUsersList").textContent="Loading registered users...";const{data,error}=await sb.rpc("admin_list_registered_users");if(error){$("registeredUsersList").textContent="Could not load registered users. Apply the registered-users SQL migration, then refresh. Details: "+error.message;return}lastRegisteredUsers=data||[];renderRegisteredUsers(lastRegisteredUsers)}
async function loadAdminActivity(){$("activityLogList").textContent="Loading activity...";const{data,error}=await sb.from("admin_activity_logs").select("id,admin_user_id,action,target_type,target_id,created_at").order("created_at",{ascending:false}).limit(200);if(error){$("activityLogList").textContent="Could not load activity log: "+error.message;return}const rows=data||[];$("activityLogList").innerHTML=rows.map(x=>'<div class="article-row"><div><strong>'+safe(x.action.toUpperCase())+' · '+safe(x.target_type.replaceAll("_"," ")) +'</strong><div class="muted">Target: '+safe(x.target_id||"Not recorded")+'</div><div class="muted">Administrator: '+(x.admin_user_id===user?.id?"You":safe(x.admin_user_id))+' · '+new Date(x.created_at).toLocaleString()+'</div></div></div>').join("")||"No administrator activity recorded yet.";}
async function deleteRegisteredUser(targetUserId,email){if(!targetUserId){msg("This user record has no account ID. Refresh the list and try again.");return}const typed=prompt("Permanently delete "+email+"? This cannot be undone. Type DELETE to continue.");if(typed!=="DELETE")return;const{data:{session}}=await sb.auth.getSession();if(!session){msg("Your administrator session has expired. Sign in again.");return}msg("Deleting account...");const{data,error}=await sb.functions.invoke("delete-account",{body:{target_user_id:targetUserId},headers:{Authorization:"Bearer "+session.access_token}});if(error){let detail=error.message;try{const response=error.context;if(response){const body=await response.clone().json();detail=[body.error,body.details,body.code?("Code: "+body.code):""].filter(Boolean).join(" | ")||body.message||JSON.stringify(body)}}catch(parseError){try{const response=error.context;const body=await response.clone().text();if(body)detail=body}catch(textError){}}msg("Account was not deleted: "+detail);return}if(data?.error){msg("Account was not deleted: "+data.error);return}msg("User account deleted.");await loadRegisteredUsers();await loadAnalytics()}
let readerOpinionRows=[],readerOpinionPage=0,readerOpinionTotal=0;const readerOpinionPageSize=40;
function readerOpinionMessage(t){$("readerOpinionMessage").textContent=t}
async function loadReaderOpinions(){ $("readerOpinionsList").textContent="Loading submissions…";const f=$("readerOpinionFilter").value;let q=sb.from("reader_opinions").select("id,display_name,title,category,language,body,status,created_at",{count:"exact"}).order("created_at",{ascending:false}).range(readerOpinionPage*readerOpinionPageSize,(readerOpinionPage+1)*readerOpinionPageSize-1);if(f!=="all")q=q.eq("status",f);const{data,error,count}=await q;if(error){$("readerOpinionsList").textContent="Could not load submissions: "+error.message;return}readerOpinionRows=data||[];readerOpinionTotal=count||0;renderReaderOpinions();}
function renderReaderOpinions(){const rows=readerOpinionRows;$("readerOpinionsList").innerHTML=rows.map(x=>"<article class=\"article-row\"><div><strong>"+safe(x.title)+"</strong><div class=\"muted\">"+safe(x.display_name)+" · "+safe(x.category)+" · "+safe(x.status)+" · "+new Date(x.created_at).toLocaleString()+"</div><p style=\"white-space:pre-wrap\">"+safe(x.body)+"</p></div><div><button class=\"btn secondary\" data-reader-edit=\""+x.id+"\">Edit</button> <button class=\"btn\" data-reader-approve=\""+x.id+"\">Approve</button> <button class=\"btn secondary\" data-reader-reject=\""+x.id+"\">Reject</button> <button class=\"btn danger\" data-reader-delete=\""+x.id+"\">Delete</button> <button class=\"btn secondary\" data-reader-comments=\""+x.id+"\">Comments</button></div><div id=\"reader-opinion-comments-"+x.id+"\" class=\"hidden\" style=\"flex-basis:100%;width:100%\"></div></article>").join("")||"No submissions in this view.";$("readerOpinionPageStatus").textContent=readerOpinionTotal?("Page "+(readerOpinionPage+1)+" of "+Math.ceil(readerOpinionTotal/readerOpinionPageSize)+" · "+readerOpinionTotal+" submissions"):"No submissions";$("readerOpinionPrev").disabled=readerOpinionPage===0;$("readerOpinionNext").disabled=(readerOpinionPage+1)*readerOpinionPageSize>=readerOpinionTotal;document.querySelectorAll("[data-reader-edit]").forEach(b=>b.onclick=()=>editReaderOpinion(b.dataset.readerEdit));document.querySelectorAll("[data-reader-approve]").forEach(b=>b.onclick=()=>setReaderOpinionStatus(b.dataset.readerApprove,"approved"));document.querySelectorAll("[data-reader-reject]").forEach(b=>b.onclick=()=>setReaderOpinionStatus(b.dataset.readerReject,"rejected"));document.querySelectorAll("[data-reader-delete]").forEach(b=>b.onclick=()=>deleteReaderOpinion(b.dataset.readerDelete));document.querySelectorAll("[data-reader-comments]").forEach(b=>b.onclick=()=>loadReaderOpinionComments(b.dataset.readerComments));}

async function loadReaderOpinionComments(opinionId){
 const host=$("reader-opinion-comments-"+opinionId);if(!host)return;
 if(!host.classList.contains("hidden")){host.classList.add("hidden");return}
 host.classList.remove("hidden");host.textContent="Loading comments…";
 const{data,error}=await sb.from("reader_opinion_comments").select("id,body,status,created_at").eq("reader_opinion_id",opinionId).order("created_at",{ascending:false}).limit(300);
 if(error){host.textContent="Could not load comments: "+error.message;return}
 const rows=data||[];if(!rows.length){host.textContent="No comments on this opinion.";return}
 host.innerHTML=rows.map(x=>'<div class="article-row"><div><strong>'+safe(x.body)+'</strong><div class="muted">'+safe(x.status)+' · '+new Date(x.created_at).toLocaleString()+'</div></div><div>'+(x.status==="hidden"?'<button class="btn secondary" data-reader-comment-status="'+x.id+'" data-status="approved">Restore</button>':'<button class="btn secondary" data-reader-comment-status="'+x.id+'" data-status="hidden">Hide</button>')+' <button class="btn danger" data-reader-comment-delete="'+x.id+'">Delete</button></div></div>').join("");
 host.querySelectorAll("[data-reader-comment-status]").forEach(b=>b.onclick=async()=>{const{error}=await sb.from("reader_opinion_comments").update({status:b.dataset.status}).eq("id",b.dataset.readerCommentStatus);if(error){readerOpinionMessage(error.message);return}host.classList.add("hidden");await loadReaderOpinionComments(opinionId)});
 host.querySelectorAll("[data-reader-comment-delete]").forEach(b=>b.onclick=async()=>{if(!confirm("Permanently delete this reader comment?"))return;const{error}=await sb.from("reader_opinion_comments").delete().eq("id",b.dataset.readerCommentDelete);if(error){readerOpinionMessage(error.message);return}host.classList.add("hidden");await loadReaderOpinionComments(opinionId)});
}
async function setReaderOpinionStatus(id,status){const{error}=await sb.from("reader_opinions").update({status}).eq("id",id);if(error){readerOpinionMessage(error.message);return}readerOpinionMessage("Status updated.");await loadReaderOpinions()}
async function deleteReaderOpinion(id){if(!confirm("Permanently delete this submission?"))return;const{error}=await sb.from("reader_opinions").delete().eq("id",id);if(error){readerOpinionMessage(error.message);return}await loadReaderOpinions()}
function editReaderOpinion(id){const x=readerOpinionRows.find(r=>r.id===id);if(!x)return;$("readerOpinionId").value=x.id;$("readerOpinionName").value=x.display_name;$("readerOpinionTitle").value=x.title;$("readerOpinionCategory").value=x.category;$("readerOpinionLanguage").value=x.language;$("readerOpinionBody").value=x.body;$("readerOpinionEditor").classList.remove("hidden")}
$("saveReaderOpinion").onclick=async()=>{const id=$("readerOpinionId").value;const patch={display_name:$("readerOpinionName").value.trim(),title:$("readerOpinionTitle").value.trim(),category:$("readerOpinionCategory").value,language:$("readerOpinionLanguage").value,body:$("readerOpinionBody").value.trim()};if(patch.display_name.length<2||patch.title.length<5||patch.body.length<30){readerOpinionMessage("Check required fields and minimum lengths.");return}const{error}=await sb.from("reader_opinions").update(patch).eq("id",id);if(error){readerOpinionMessage(error.message);return}$("readerOpinionEditor").classList.add("hidden");await loadReaderOpinions()};
$("cancelReaderOpinionEdit").onclick=()=>$("readerOpinionEditor").classList.add("hidden");$("readerOpinionFilter").onchange=()=>{readerOpinionPage=0;void loadReaderOpinions()};$("readerOpinionPrev").onclick=()=>{if(readerOpinionPage>0){readerOpinionPage--;void loadReaderOpinions()}};$("readerOpinionNext").onclick=()=>{if((readerOpinionPage+1)*readerOpinionPageSize<readerOpinionTotal){readerOpinionPage++;void loadReaderOpinions()}};$("refreshReaderOpinions").onclick=loadReaderOpinions;
async function init(u){user=u;const{data:admin,error}=await sb.from("opinion_admins").select("user_id").eq("user_id",u.id).maybeSingle();if(error||!admin){await sb.auth.signOut();$("loginMessage").textContent="This account is not authorised to access website administration.";return}history.replaceState({...history.state,adminPage:true,adminView:"overview"}, "", location.href);$("loginPanel").classList.add("hidden");$("dashboard").classList.remove("hidden");resetAdminInactivityTimer();void loadAnalytics();}
async function loadList(){const{data,error}=await sb.from("opinion_articles").select("id,title,slug,status,category,published_at").order("updated_at",{ascending:false});if(error){$("articleList").textContent=error.message;return}$("articleList").innerHTML=(data||[]).map(a=>'<div class="article-row"><div><strong>'+safe(a.title)+'</strong><div class="muted">'+safe(a.category)+' · '+safe(a.status)+' · '+safe(a.slug)+'</div></div><div><button class="btn secondary" data-edit="'+a.id+'">Edit</button><button class="btn danger" data-delete="'+a.id+'">Delete</button></div></div>').join("")||"No opinions yet.";document.querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>edit(b.dataset.edit));document.querySelectorAll("[data-delete]").forEach(b=>b.onclick=()=>removeArticle(b.dataset.delete))}
$("newArticle").onclick=()=>{clearForm();$("editorPanel").classList.remove("hidden");$("formTitle").textContent="New opinion";window.scrollTo({top:$("editorPanel").offsetTop,behavior:"smooth"})};
$("cancel").onclick=()=>{$("editorPanel").classList.add("hidden");clearForm()};
function clearForm(){$("articleCommentsPanel").classList.add("hidden");$("articleCommentsList").innerHTML="";["articleId","title","slug","excerpt","cover"].forEach(k=>$(k).value="");$("category").selectedIndex=0;$("status").value="draft";$("language").value="en";$("content").innerHTML=""}
async function edit(id){const{data,error}=await sb.from("opinion_articles").select("*").eq("id",id).single();if(error){msg(error.message);return} $("articleId").value=data.id;loadArticleComments(id);$("title").value=data.title;$("slug").value=data.slug;$("excerpt").value=data.excerpt||"";$("cover").value=data.cover_image_url||"";$("category").value=data.category;$("status").value=data.status;$("content").innerHTML=DOMPurify.sanitize(data[$("language").value==="hi"?"content_hi":"content_en"]||data.content_html||"",{USE_PROFILES:{html:true}});$("formTitle").textContent="Edit opinion";$("editorPanel").classList.remove("hidden");window.scrollTo({top:$("editorPanel").offsetTop,behavior:"smooth"})}
$("save").onclick=async()=>{const title=$("title").value.trim(),slug=$("slug").value.trim(),status=$("status").value;if(!title||!slug||!$("content").innerHTML.trim()){msg("Title, URL slug and article content are required.");return}if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)){msg("Use a URL slug with lowercase English letters, numbers and hyphens.");return}const now=new Date().toISOString(),id=$("articleId").value;const lang=$("language").value;const cleanContent=DOMPurify.sanitize($("content").innerHTML,{USE_PROFILES:{html:true}});const row={title,slug,excerpt:$("excerpt").value,category:$("category").value,cover_image_url:$("cover").value||null,content_html:cleanContent,[lang==="hi"?"content_hi":"content_en"]:cleanContent,status,updated_at:now};if(!id){row.created_by=user.id;row.published_at=status==="draft"?null:now}else if(status==="draft"){row.published_at=null}else{const{data:existing}=await sb.from("opinion_articles").select("published_at").eq("id",id).single();row.published_at=existing?.published_at||now}const q=id?sb.from("opinion_articles").update(row).eq("id",id):sb.from("opinion_articles").insert(row);const{error}=await q;if(error){msg(error.message);return}msg("Article saved.");$("editorPanel").classList.add("hidden");clearForm();loadList()};
async function removeArticle(id){if(!confirm("Permanently delete this opinion?"))return;const{error}=await sb.from("opinion_articles").delete().eq("id",id);msg(error?error.message:"Opinion deleted.");loadList()}
function safe(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}

async function loadAnalytics(){
 const [arts,comments,likes]=await Promise.all([
  sb.from("opinion_articles").select("id,view_count,status"),
  sb.from("opinion_comments").select("id",{count:"exact",head:true}),
  sb.from("opinion_likes").select("id",{count:"exact",head:true})
 ]);
 if(arts.error||comments.error||likes.error){$("analytics").textContent="Statistics unavailable.";return}
 const totalViews=(arts.data||[]).reduce((n,x)=>n+Number(x.view_count||0),0);
 $("analytics").textContent=(arts.data||[]).length+" articles · "+(arts.data||[]).filter(x=>x.status==="published").length+" published · "+totalViews+" views · "+(likes.count||0)+" likes · "+(comments.count||0)+" comments";
}
async function loadArticleCommentsForCurrentArticle(){const articleId=$("articleId").value;if(articleId)await loadArticleComments(articleId)}
async function loadArticleComments(articleId){
 $("articleCommentsPanel").classList.remove("hidden");
 $("articleCommentsList").textContent="Loading comments...";
 const {data,error}=await sb.from("opinion_comments").select("id,user_id,body,status,created_at").eq("article_id",articleId).order("created_at",{ascending:false});
 if(error){$("articleCommentsList").textContent=error.message;return}
 const comments=data||[];
 if(!comments.length){$("articleCommentsList").textContent="No comments on this article.";return}
 const ids=[...new Set(comments.map(x=>x.user_id))];
 const {data:profiles}=await sb.from("opinion_profiles").select("user_id,display_name").in("user_id",ids);
 const names=new Map((profiles||[]).map(x=>[x.user_id,x.display_name]));
 $("articleCommentsList").innerHTML=comments.map(x=>'<div class="article-row"><div><strong>'+safe(names.get(x.user_id)||"Reader")+'</strong><p>'+safe(x.body)+'</p><div class="muted">'+new Date(x.created_at).toLocaleString()+'</div></div><button class="btn danger" data-delete-article-comment="'+x.id+'">Delete permanently</button></div>').join("");
 document.querySelectorAll("[data-delete-article-comment]").forEach(b=>b.onclick=()=>removeArticleComment(b.dataset.deleteArticleComment,articleId));
}
async function removeArticleComment(id,articleId){
 if(!confirm("Permanently delete this comment and its replies? This cannot be undone."))return;
 const {error}=await sb.from("opinion_comments").delete().eq("id",id);
 msg(error?error.message:"Comment permanently deleted.");
 if(!error){loadArticleComments(articleId);loadAnalytics()}
}
function showResetForm(){
 $("loginPanel").classList.add("hidden");
 $("dashboard").classList.add("hidden");
 $("resetPanel").classList.remove("hidden");
 $("resetMessage").textContent="Recovery session verified. Choose a new password.";
}
sb.auth.onAuthStateChange((event)=>{
 if(event==="PASSWORD_RECOVERY") showResetForm();
});
async function establishRecoverySession(){
 const query=new URLSearchParams(location.search);
 const hash=new URLSearchParams(location.hash.slice(1));
 const code=query.get("code");
 const tokenHash=query.get("token_hash")||hash.get("token_hash");
 const hashAccess=hash.get("access_token");
 const hashRefresh=hash.get("refresh_token");
 const recoveryRequested=query.get("type")==="recovery"||hash.get("type")==="recovery"||!!code||!!tokenHash;
 if(code){
  const {error}=await sb.auth.exchangeCodeForSession(code);
  if(error) throw error;
 }else if(tokenHash){
  const {error}=await sb.auth.verifyOtp({token_hash:tokenHash,type:"recovery"});
  if(error) throw error;
 }else if(hashAccess&&hashRefresh){
  const {error}=await sb.auth.setSession({access_token:hashAccess,refresh_token:hashRefresh});
  if(error) throw error;
 }
 if(recoveryRequested){
  const {data:{session},error}=await sb.auth.getSession();
  if(error) throw error;
  if(!session) throw new Error("Supabase did not establish a recovery session. Request a new password-reset email and open the newest link.");
  history.replaceState({},document.title,location.pathname);
  showResetForm();
  return true;
 }
 return false;
}
try{
 const isRecovery=await establishRecoverySession();
 if(!isRecovery){
  const {data:{user:u}}=await sb.auth.getUser();
  if(u) await init(u);
 }
}catch(error){
 $("loginMessage").textContent=error.message;
 $("resetPanel").classList.add("hidden");
 $("loginPanel").classList.remove("hidden");
}

const scriptureState={scriptures:[],sections:[],verses:[],translations:[],selectedCategory:"all",selectedSectionId:null,editMode:false};
const scriptureMsg=(id,message)=>{const el=$(id);if(el)el.textContent=message};
const fillSelect=(el,rows,placeholder,selected)=>{el.innerHTML='<option value="">'+safe(placeholder)+'</option>'+rows.map(x=>'<option value="'+safe(x.id)+'">'+safe(x.title||x.section_type||x.id)+'</option>').join('');if(selected)el.value=selected};
function selectedScripture(){return scriptureState.scriptures.find(x=>x.id===$("scriptureSelect").value)}
function selectedSection(){return scriptureState.sections.find(x=>x.id===$("sectionSelect").value)}
const scriptureCategories=[
 {name:"Vedas",description:"The four Vedas and their textual traditions."},
 {name:"Upanishads",description:"Principal and other Upanishadic texts."},
 {name:"Epics (Itihasa)",description:"The Ramayana and Mahabharata traditions."},
 {name:"Bhagavad Gita",description:"The eighteen chapters of the Bhagavad Gita."},
 {name:"Puranas",description:"The Mahapuranas and related Purana literature."},
 {name:"Vedangas",description:"The six auxiliary disciplines of Vedic study."},
 {name:"Upavedas",description:"Traditional auxiliary knowledge systems."},
 {name:"Shrauta and Grihya Sutras",description:"Vedic ritual and domestic traditions."},
 {name:"Dharmashastras and Smritis",description:"Texts on dharma, law and social duties."},
 {name:"Agamas and Tantras",description:"Shaiva, Vaishnava and Shakta traditions."},
 {name:"Darshanas",description:"The classical Indian philosophical systems."},
 {name:"Yoga and Vedanta Texts",description:"Major works of yoga and Vedantic philosophy."},
 {name:"Stotras and Devotional Literature",description:"Hymns, prayers and devotional compositions."},
 {name:"Regional Hindu Literary Traditions",description:"Hindu literary works in regional languages."},
 {name:"Other Indian Traditions",description:"Separate collections of other Indian knowledge traditions."}
];
function categoryForScripture(row){
 const value=((row.title||"")+" "+(row.slug||"")).normalize("NFD").replace(/[\\u0300-\\u036f]/g,"").toLowerCase();
 const has=(...terms)=>terms.some(term=>value.includes(term));
 if(has("upanishad"))return "Upanishads";
 if(has("ramayana","ramayan","mahabharata","itihasa"))return "Epics (Itihasa)";
 if(has("bhagavadgita","bhagavad-gita","bhagavad gita"))return "Bhagavad Gita";
 if(has("purana","puranam"))return "Puranas";
 if(has("vedanga","shiksha","vyakarana","chandas","nirukta","jyotisha","kalpa"))return "Vedangas";
 if(has("upaveda","ayurveda","dhanurveda","gandharvaveda","sthaptyaveda"))return "Upavedas";
 if(has("shrauta","grihya","dharma sutra","shulba"))return "Shrauta and Grihya Sutras";
 if(has("smriti","smrti","manusmriti","yajnavalkya","dharmashastra","parashara"))return "Dharmashastras and Smritis";
 if(has("agama","agamas","tantra"))return "Agamas and Tantras";
 if(has("nyaya","vaisheshika","samkhya","mimamsa","vedanta","darshana"))return "Darshanas";
 if(has("yoga sutra","brahma sutra","hatha yoga","vedanta prakarana"))return "Yoga and Vedanta Texts";
 if(has("stotra","sahasranama","vedic sukta","bhajan"))return "Stotras and Devotional Literature";
 if(has("tamil","telugu","kannada","malayalam","bengali","marathi","odia","regional"))return "Regional Hindu Literary Traditions";
 if(has("buddhist","jain","sikh"))return "Other Indian Traditions";
 if(has("rigveda","yajurveda","samaveda","atharvaveda","veda"))return "Vedas";
 return "Other Indian Traditions";
}
function showScriptureBrowser(){
 $("scriptureWorkspace").classList.add("hidden");$("scriptureBrowser").classList.remove("hidden");
 $("scriptureBackToLibrary").classList.add("hidden");
 $("scriptureSearch").value="";scriptureState.selectedCategory="all";
 renderScriptureBrowser();
}
function renderScriptureBrowser(){
 const search=($("scriptureSearch").value||"").trim().toLowerCase();
 const category=scriptureState.selectedCategory;
 const matches=scriptureState.scriptures.filter(row=>{
  const name=(row.title||"")+" "+(row.title_hindi||"")+" "+(row.slug||"");
  return (!search||name.toLowerCase().includes(search))&&(category==="all"||categoryForScripture(row)===category);
 });
 $("scriptureCategoryGrid").innerHTML=scriptureCategories.map(c=>{
  const count=scriptureState.scriptures.filter(x=>categoryForScripture(x)===c.name).length;
  return '<button type="button" class="category-card'+(category===c.name?" active":"")+'" data-scripture-category="'+safe(c.name)+'"><div class="symbol">✧</div><h3>'+safe(c.name)+'</h3><p>'+safe(c.description)+' · '+count+' texts</p></button>';
 }).join("");
 $("scriptureBrowseTitle").textContent=category==="all"?"All Scriptures":category;
 $("scriptureBrowseDescription").textContent=search?"Search results across the library.":category==="all"?"Choose a category or search the complete library.":"Select a scripture to open its textual divisions.";
 $("scriptureBrowseList").innerHTML=matches.map(row=>'<button type="button" class="item-card" data-open-scripture="'+safe(row.id)+'"><span><strong>'+safe(row.title)+'</strong><small>'+safe(row.title_hindi||row.description||row.slug||"Open scripture library")+'</small></span><span class="item-arrow">›</span></button>').join("")||'<p class="muted">No matching scriptures found. Try another search or category.</p>';
 document.querySelectorAll("[data-scripture-category]").forEach(b=>b.onclick=()=>{scriptureState.selectedCategory=b.dataset.scriptureCategory;$("scriptureSearch").value="";renderScriptureBrowser()});
 document.querySelectorAll("[data-open-scripture]").forEach(b=>b.onclick=()=>openSelectedScripture(b.dataset.openScripture));
}
async function withScriptureTimeout(promise,label){
 let timer;try{return await Promise.race([promise,new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error(label+" timed out. Check the Supabase connection and try again.")),15000)})])}finally{clearTimeout(timer)}
}
async function loadScriptureAdmin(){
 scriptureMsg("scriptureMessage","Connecting to the scripture library…");
 try{
  const {data,error}=await withScriptureTimeout(sb.from("scriptures").select("*").order("title"),"Loading scriptures");
  if(error)throw error;
  scriptureState.scriptures=data||[];
  $("scriptureSelect").innerHTML='<option value="">Choose a scripture</option>'+scriptureState.scriptures.map(x=>'<option value="'+safe(x.id)+'">'+safe(x.title)+'</option>').join('');
  renderScriptureBrowser();
  scriptureMsg("scriptureMessage",scriptureState.scriptures.length+" scriptures available.");
 }catch(error){$("scriptureBrowseList").innerHTML='<p class="muted">The scripture list could not be loaded.</p>';scriptureMsg("scriptureMessage","Could not load scriptures: "+error.message)}
}
async function openSelectedScripture(id){
 const row=scriptureState.scriptures.find(x=>String(x.id)===String(id));if(!row)return;
 $("scriptureSelect").value=row.id;$("scriptureBrowser").classList.add("hidden");$("scriptureWorkspace").classList.remove("hidden");$("scriptureBackToLibrary").classList.remove("hidden");
 $("selectedScriptureName").textContent=row.title;$("selectedScriptureTitle").textContent=row.title;$("selectedScriptureDescription").textContent=row.description||row.title_hindi||"Browse the original divisions and passages.";
 $("scriptureId").value=row.id;setScriptureEditMode(false);await loadSectionsAdmin();
}
function renderSectionTree(){
 const list=$("scriptureSectionsList");const rows=scriptureState.sections;
 if(!rows.length){list.innerHTML='<p class="muted">No divisions have been added to this scripture yet.</p>';return}
 const childrenOf=parent=>rows.filter(x=>(x.parent_section_id||null)===(parent||null)).sort((a,b)=>String(a.section_number||"").localeCompare(String(b.section_number||""),undefined,{numeric:true})||String(a.title||"").localeCompare(String(b.title||"")));
 const flattened=[];const walk=(parent,depth)=>childrenOf(parent).forEach(x=>{flattened.push({row:x,depth});walk(x.id,depth+1)});walk(null,0);
 // Include orphaned or cyclically detached records rather than hiding them.
 rows.forEach(x=>{if(!flattened.some(y=>y.row.id===x.id))flattened.push({row:x,depth:0})});
 list.innerHTML=flattened.map(({row,depth})=>'<button type="button" class="scripture-section-item'+(scriptureState.selectedSectionId===row.id?" active":"")+'" data-open-section="'+safe(row.id)+'" style="padding-left:'+(12+depth*15)+'px"><span class="section-depth">'+(depth?"↳":"✧")+'</span><strong>'+safe(row.title||row.section_type||"Section")+'</strong><span class="section-number">'+safe(row.section_number||"")+'</span></button>').join("");
 list.querySelectorAll("[data-open-section]").forEach(b=>b.onclick=()=>{scriptureState.selectedSectionId=b.dataset.openSection;$("sectionSelect").value=b.dataset.openSection;renderSectionTree();void loadVersesAdmin()});
}
async function loadSectionsAdmin(keepId){
 const scripture=selectedScripture();scriptureState.sections=[];scriptureState.verses=[];scriptureState.translations=[];scriptureState.selectedSectionId=keepId||null;
 $("verseList").innerHTML='<p class="muted">Select a division to view its passages.</p>';
 if(!scripture){$("scriptureSectionsList").innerHTML='<p class="muted">Select a scripture first.</p>';return}
 $("scriptureSectionsList").innerHTML='<p class="muted">Loading divisions…</p>';
 try{
  const {data,error}=await withScriptureTimeout(sb.from("text_sections").select("*").eq("scripture_id",scripture.id),"Loading divisions");
  if(error)throw error;scriptureState.sections=data||[];
  const sorted=[...scriptureState.sections].sort((a,b)=>String(a.section_number||"").localeCompare(String(b.section_number||""),undefined,{numeric:true}));
  fillSelect($("sectionSelect"),sorted,"Choose a section",keepId);fillSelect($("sectionParent"),sorted,"Top-level section");
  renderSectionTree();scriptureMsg("sectionMessage",sorted.length+" divisions loaded.");
  if(keepId&&$("sectionSelect").value)await loadVersesAdmin();
 }catch(error){$("scriptureSectionsList").innerHTML='<p class="muted">Could not load divisions: '+safe(error.message)+'</p>'}
}
async function loadVersesAdmin(){
 const section=selectedSection();if(!section){$("verseList").innerHTML='<p class="muted">Select a division to view its passages.</p>';return}
 $("verseList").innerHTML='<p class="muted">Loading passages…</p>';
 try{
  const {data:verses,error}=await withScriptureTimeout(sb.from("verses").select("*").eq("section_id",section.id).order("verse_number"),"Loading passages");
  if(error)throw error;scriptureState.verses=verses||[];
  const ids=scriptureState.verses.map(v=>v.id);scriptureState.translations=[];
  if(ids.length){const {data,error:te}=await withScriptureTimeout(sb.from("translations").select("*").in("verse_id",ids),"Loading translations");if(te)throw te;scriptureState.translations=data||[]}
  $("verseList").innerHTML=scriptureState.verses.map(v=>{
   const trs=scriptureState.translations.filter(t=>t.verse_id===v.id);
   const translation=(langs)=>trs.filter(t=>langs.includes(String(t.language||"").toLowerCase())).map(t=>'<div class="scripture-translation"><strong>'+safe(String(t.language).toLowerCase()==="hi"||String(t.language).toLowerCase()==="hindi"?"HINDI":"ENGLISH")+'</strong>'+safe(t.translation)+'</div>').join("");
   return '<article class="scripture-verse-card"><div class="scripture-verse-top"><span>PASSAGE '+safe(v.verse_number)+'</span><span>'+safe(v.status||"")+'</span>'+(scriptureState.editMode?'<span><button type="button" class="btn secondary" data-edit-verse="'+safe(v.id)+'">Edit</button><button type="button" class="btn danger" data-delete-verse="'+safe(v.id)+'">Delete</button></span>':"")+'</div><div class="scripture-verse-sanskrit">'+safe(v.sanskrit||"")+'</div>'+(v.transliteration?'<div class="scripture-verse-iaST">'+safe(v.transliteration)+'</div>':"")+translation(["hi","hindi"])+translation(["en","english"])+'</article>';
  }).join("")||'<p class="muted">No passages in this division yet.</p>';
  $("verseList").querySelectorAll("[data-edit-verse]").forEach(b=>b.onclick=()=>editVerse(b.dataset.editVerse));
  $("verseList").querySelectorAll("[data-delete-verse]").forEach(b=>b.onclick=()=>deleteVerse(b.dataset.deleteVerse));
 }catch(error){$("verseList").innerHTML='<p class="muted">Could not load passages: '+safe(error.message)+'</p>'}
}
function setScriptureEditMode(enabled){
 scriptureState.editMode=!!enabled;
 $("toggleScriptureEdit").textContent=enabled?"Finish editing":"Edit";
 $("scriptureEditBanner").classList.toggle("hidden",!enabled);
 document.querySelectorAll(".scripture-edit-only").forEach(el=>el.classList.toggle("hidden",!enabled));
 if(!enabled){closeForm("scriptureFormPanel");closeForm("sectionFormPanel");closeForm("verseFormPanel")}
 if(scriptureState.selectedSectionId)void loadVersesAdmin();
}
function openScriptureForm(row){if(!scriptureState.editMode)return;$("scriptureFormPanel").classList.remove("hidden");$("scriptureFormHeading").textContent=row?"Edit scripture details":"Add scripture";$("scriptureId").value=row?.id||"";$("scriptureTitle").value=row?.title||"";$("scriptureTitleHindi").value=row?.title_hindi||"";$("scriptureSlug").value=row?.slug||"";$("scriptureDescription").value=row?.description||"";$("scripturePublished").value=String(row?.published??true)}
function openSectionForm(row){if(!scriptureState.editMode)return;const scripture=selectedScripture();if(!scripture){scriptureMsg("sectionMessage","Select a scripture first.");return}$("sectionFormPanel").classList.remove("hidden");$("sectionFormHeading").textContent=row?"Edit section":"Add section";$("sectionId").value=row?.id||"";$("sectionTitle").value=row?.title||"";$("sectionType").value=row?.section_type||"";$("sectionNumber").value=row?.section_number||"";fillSelect($("sectionParent"),scriptureState.sections.filter(x=>x.id!==row?.id),"Top-level section",row?.parent_section_id||"")}
function closeForm(id){$(id).classList.add("hidden")}
function slugFromTitle(value){return value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}
$("scriptureSearch").addEventListener("input",()=>{scriptureState.selectedCategory="all";renderScriptureBrowser()});
$("scriptureBackToLibrary").onclick=showScriptureBrowser;$("scriptureBreadcrumbAll").onclick=showScriptureBrowser;
$("scriptureTitle").addEventListener("input",()=>{if(!$("scriptureId").value)$("scriptureSlug").value=slugFromTitle($("scriptureTitle").value)});
$("toggleScriptureEdit").onclick=()=>setScriptureEditMode(!scriptureState.editMode);
$("newScripture").onclick=()=>{setScriptureEditMode(true);$("scriptureWorkspace").classList.remove("hidden");$("scriptureBrowser").classList.add("hidden");$("scriptureBackToLibrary").classList.remove("hidden");$("selectedScriptureName").textContent="New scripture";$("selectedScriptureTitle").textContent="Add a scripture";$("selectedScriptureDescription").textContent="Create a new entry in the library.";scriptureState.selectedSectionId=null;openScriptureForm(null)};
$("editScripture").onclick=()=>{const row=selectedScripture();if(row)openScriptureForm(row)};
$("cancelScripture").onclick=()=>closeForm("scriptureFormPanel");
$("saveScripture").onclick=async()=>{
 const title=$("scriptureTitle").value.trim(),slug=$("scriptureSlug").value.trim();if(!title||!slug){scriptureMsg("scriptureMessage","Title and slug are required.");return}
 const row={title,title_hindi:$("scriptureTitleHindi").value.trim()||null,slug,description:$("scriptureDescription").value.trim()||null,published:$("scripturePublished").value==="true"};const id=$("scriptureId").value;
 const q=id?sb.from("scriptures").update(row).eq("id",id):sb.from("scriptures").insert(row).select("*").single();
 const result=await q;if(result.error){scriptureMsg("scriptureMessage",result.error.message);return}
 const saved=result.data||{...row,id};closeForm("scriptureFormPanel");await loadScriptureAdmin();
 if(id){await openSelectedScripture(id);setScriptureEditMode(true)}else{await openSelectedScripture(saved.id);setScriptureEditMode(true)}
 scriptureMsg("scriptureMessage","Scripture changes saved.");
};
$("deleteScripture").onclick=async()=>{const row=selectedScripture();if(!row)return;if(!confirm("Permanently delete "+row.title+" and its linked sections, passages and translations where cascading rules apply? This cannot be undone."))return;const {error}=await sb.from("scriptures").delete().eq("id",row.id);if(error){scriptureMsg("scriptureMessage",error.message);return}scriptureState.selectedSectionId=null;await loadScriptureAdmin();showScriptureBrowser();scriptureMsg("scriptureMessage","Scripture deleted.")};
$("newSection").onclick=()=>openSectionForm(null);
$("editSection").onclick=()=>{const row=selectedSection();if(!row){scriptureMsg("sectionMessage","Select a division first.");return}openSectionForm(row)};
$("cancelSection").onclick=()=>closeForm("sectionFormPanel");
$("saveSection").onclick=async()=>{const scripture=selectedScripture(),title=$("sectionTitle").value.trim(),type=$("sectionType").value.trim();if(!scripture||!title||!type){scriptureMsg("sectionMessage","Enter a section title and type.");return}const row={scripture_id:scripture.id,parent_section_id:$("sectionParent").value||null,title,section_type:type,section_number:$("sectionNumber").value.trim()||null};const id=$("sectionId").value;const q=id?sb.from("text_sections").update(row).eq("id",id):sb.from("text_sections").insert(row);const {error}=await q;if(error){scriptureMsg("sectionMessage",error.message);return}closeForm("sectionFormPanel");await loadSectionsAdmin(id||undefined);scriptureMsg("sectionMessage","Section changes saved.")};
$("deleteSection").onclick=async()=>{const row=selectedSection();if(!row)return;if(!confirm("Permanently delete this section? Depending on database relationships, child sections, passages and translations may also be deleted. This cannot be undone."))return;const {error}=await sb.from("text_sections").delete().eq("id",row.id);if(error){scriptureMsg("sectionMessage",error.message);return}scriptureState.selectedSectionId=null;await loadSectionsAdmin();scriptureMsg("sectionMessage","Section deleted.")};
function openVerseForm(row){if(!scriptureState.editMode)return;const section=selectedSection();if(!section){scriptureMsg("sectionMessage","Select a division first.");return}$("verseFormPanel").classList.remove("hidden");$("verseFormHeading").textContent=row?"Edit passage":"Add passage";$("verseId").value=row?.id||"";$("verseNumber").value=row?.verse_number||"";$("verseStatus").value=row?.status||"published";$("verseSanskrit").value=row?.sanskrit||"";$("verseTransliteration").value=row?.transliteration||"";const translations=scriptureState.translations.filter(t=>t.verse_id===row?.id);$("translationEditor").innerHTML=["hi","en"].map(lang=>{const t=translations.find(x=>[lang,lang==="hi"?"hindi":"english"].includes(String(x.language).toLowerCase()));return '<label for="translation-'+lang+'">'+(lang==="hi"?"Hindi translation":"English translation")+'</label><textarea id="translation-'+lang+'" data-translation-id="'+safe(t?.id||"")+'" rows="3">'+safe(t?.translation||"")+'</textarea>'}).join("")}
$("newVerse").onclick=()=>openVerseForm(null);$("cancelVerse").onclick=()=>closeForm("verseFormPanel");
async function editVerse(id){const row=scriptureState.verses.find(v=>String(v.id)===String(id));if(row)openVerseForm(row)}
$("saveVerse").onclick=async()=>{
 const section=selectedSection(),number=$("verseNumber").value.trim();if(!section||!number){scriptureMsg("sectionMessage","Enter a passage number.");return}
 const row={section_id:section.id,verse_number:number,sanskrit:$("verseSanskrit").value,transliteration:$("verseTransliteration").value,status:$("verseStatus").value};const id=$("verseId").value;let verseId=id;
 if(id){const {error}=await sb.from("verses").update(row).eq("id",id);if(error){scriptureMsg("sectionMessage",error.message);return}}
 else{const {data,error}=await sb.from("verses").insert(row).select("id").single();if(error){scriptureMsg("sectionMessage",error.message);return}verseId=data.id}
 for(const lang of ["hi","en"]){const field=$("translation-"+lang),value=field.value.trim(),translationId=field.dataset.translationId;if(!value){if(translationId){const {error}=await sb.from("translations").delete().eq("id",translationId);if(error){scriptureMsg("sectionMessage",error.message);return}}continue}const tr={verse_id:verseId,language:lang,translation:value};const result=translationId?await sb.from("translations").update(tr).eq("id",translationId):await sb.from("translations").insert(tr);if(result.error){scriptureMsg("sectionMessage",result.error.message);return}}
 closeForm("verseFormPanel");await loadVersesAdmin();scriptureMsg("sectionMessage","Passage and translations saved.");
};
async function deleteVerse(id){if(!confirm("Permanently delete this passage and its translations where cascading rules apply?"))return;const {error}=await sb.from("verses").delete().eq("id",id);if(error){scriptureMsg("sectionMessage",error.message);return}await loadVersesAdmin()}
