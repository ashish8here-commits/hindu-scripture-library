
import {createClient} from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";
import DOMPurify from "https://cdn.jsdelivr.net/npm/dompurify@3.2.6/+esm";
const supabase=createClient("https://kkwhudsghnyfwotyyjiy.supabase.co","sb_publishable_l_D_xbYG3qgO9oYWs7GhMA_MVwyrH42");
const categories=["Philosophy","Society","Religion & Spirituality","History","Politics & Governance","Education","Science & Knowledge","Personal Reflections"];
const slug=new URLSearchParams(location.search).get("article")||"";
if(slug && slug!=="opinion"){document.getElementById("homePage").hidden=true;document.querySelector(".intro").hidden=true;document.getElementById("articlePage").hidden=false;loadArticle(slug)}else{loadArticles()}
async function loadArticles(){
 const {data,error}=await supabase.from("opinion_articles").select("id,title,slug,excerpt,category,cover_image_url,published_at,updated_at,status,view_count").in("status",["published","archived"]).order("published_at",{ascending:false});
 const home=document.getElementById("homePage"),listing=document.getElementById("listingPage");
 if(error){document.getElementById("categorySections").innerHTML='<div class="empty">The opinion archive is being prepared.</div>';return}
 const articles=data||[],published=articles.filter(a=>a.status==="published");
 const params=new URLSearchParams(location.search),categoryParam=params.get("category"),yearParam=params.get("year");
 const normalizeCategory=value=>String(value||"Uncategorized").trim().replace(/\\s+/g," ").toLowerCase();
 const card=a=>'<a class="article-card" href="'+url(a.slug)+'"><span class="eyebrow">'+esc(a.category||"Uncategorized")+'</span><h3>'+esc(a.title)+'</h3><div class="meta">'+date(a.published_at)+'</div><p>'+esc(a.excerpt||"")+'</p></a>';
 if(categoryParam||yearParam){
  home.hidden=true;document.querySelector(".intro").hidden=true;listing.hidden=false;
  let heading="",items=[];
  if(categoryParam){
   heading=categoryParam;
   items=published.filter(a=>normalizeCategory(a.category)===normalizeCategory(categoryParam));
  }else{
   heading=yearParam+" Opinions";
   items=articles.filter(a=>a.published_at&&String(new Date(a.published_at).getFullYear())===String(yearParam));
  }
  listing.innerHTML='<div class="crumb"><a href="./">← All Opinions</a></div><div class="section-head"><h2>'+esc(heading)+'</h2><small>'+items.length+' '+(items.length===1?'opinion':'opinions')+'</small></div>'+(items.length?'<div class="articles">'+items.map(card).join("")+'</div>':'<div class="empty">No opinions found in this section.</div>');
  return;
 }
 const featured=[...published].sort((a,b)=>(b.view_count||0)-(a.view_count||0))[0];
 if(featured){document.getElementById("featuredSection").innerHTML='<div class="section-head"><h2>Featured Opinion</h2><small>Most read</small></div><article class="featured"><div class="featured-image">'+(featured.cover_image_url?'<img alt="" src="'+featured.cover_image_url+'" style="width:100%;height:100%;object-fit:cover">':'✦ ॐ ✦')+'</div><div class="featured-copy"><span class="eyebrow">Most read · '+esc(featured.category)+'</span><h3>'+esc(featured.title)+'</h3><div class="meta">'+date(featured.published_at)+'</div><p class="excerpt">'+esc(featured.excerpt||"")+'</p><a class="read-link" href="'+url(featured.slug)+'">Read opinion</a></div></article>'}
 const years=[...new Set(articles.filter(a=>a.published_at).map(a=>new Date(a.published_at).getFullYear()))].sort((a,b)=>b-a);
 years.forEach(y=>document.getElementById("years").insertAdjacentHTML("beforeend",'<a class="year" href="?year='+encodeURIComponent(y)+'">'+y+'</a>'));
 const available=[...new Set(published.map(a=>String(a.category||"Uncategorized").trim()||"Uncategorized"))];
 const categoryList=[...categories,...available.filter(value=>!categories.some(category=>normalizeCategory(value)===normalizeCategory(category)))];
 const host=document.getElementById("categorySections");
 host.innerHTML='<div class="category-tabs" id="categoryTabs" aria-label="Opinion categories">'+categoryList.map(category=>'<a class="category-tab" href="?category='+encodeURIComponent(category)+'">'+esc(category)+'</a>').join("")+'</div><div id="searchResults" class="opinion-category" hidden></div>';
 const search=document.getElementById("search");
 const tabs=document.getElementById("categoryTabs");
 const results=document.getElementById("searchResults");
 if(search)search.addEventListener("input",()=>{
  const term=search.value.trim().toLocaleLowerCase();
  if(!term){tabs.hidden=false;results.hidden=true;results.innerHTML="";return}
  const matches=published.filter(article=>{
   const searchable=[article.title,article.excerpt,article.category,article.slug].filter(Boolean).join(" ").toLocaleLowerCase();
   return searchable.includes(term);
  });
  tabs.hidden=true;
  results.hidden=false;
  results.innerHTML='<div class="section-head"><h2>Search Results</h2><small>'+matches.length+' '+(matches.length===1?'opinion found':'opinions found')+'</small></div>'+(matches.length?'<div class="articles">'+matches.map(card).join("")+'</div>':'<div class="empty">No matching opinions found. Try another title or keyword.</div>');
 });
}
async function loadArticle(s){
 const el=document.getElementById("articlePage");
 const {data,error}=await supabase.from("opinion_articles").select("*").eq("slug",s).in("status",["published","archived"]).maybeSingle();
 if(error||!data){el.innerHTML='<div class="empty">This opinion could not be found.</div>';return}
 supabase.auth.getSession().then(({data:sessionData,error:sessionError})=>{if(sessionError){console.warn("Could not check viewer session:",sessionError);return}if(sessionData.session?.user){supabase.rpc("increment_opinion_view",{article_slug:s}).then(({error})=>{if(error)console.warn("View counter update failed:",error)})}});
 const hasHindi=!!String(data.content_hi||"").trim(),hasEnglish=!!String(data.content_en||"").trim();
 const initial=hasEnglish?"en":"hi";
 el.innerHTML='<article class="article-view"><div class="crumb"><a href="./">Opinion</a> / '+esc(data.category)+'</div><span class="eyebrow">'+esc(data.category)+'</span><h1>'+esc(data.title)+'</h1><div class="meta">Published '+date(data.published_at)+' · Updated '+date(data.updated_at||data.published_at)+'</div>'+(data.cover_image_url?'<img src="'+esc(data.cover_image_url)+'" alt="" style="width:100%;margin:24px 0;border-radius:8px">':'')+'<div class="article-actions"><button id="like" class="icon-button" type="button" aria-label="Like" title="Like"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg><span id="likeCount">0</span></button><button id="copy" class="icon-button" type="button" aria-label="Copy link" title="Copy link"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.1 0l3-3a5 5 0 0 0-7.1-7.1l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.1 0l-3 3a5 5 0 0 0 7.1 7.1l1.7-1.7"/></svg></button><button id="share" class="icon-button" type="button" aria-label="Share" title="Share"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.7 10.7 6.6-4.4M8.7 13.3l6.6 4.4"/></svg></button>'+(hasHindi&&hasEnglish?'<button id="lang" data-lang="'+initial+'">हिन्दी</button>':'')+'</div><div class="article-body" id="articleContent"></div><p class="meta" id="languageNote"></p><section class="comments" id="comments"><div class="section-head comments-head"><h2>Comments <span id="commentCount" class="comment-count">0</span> </h2><label class="comment-sort">Sort by <select id="commentSort"><option value="newest">Newest first</option><option value="oldest">Oldest first</option></select></label></div><div id="commentAuth" class="comment-auth"><p class="meta">Sign in or create a Registered User account to join the discussion.</p><a class="btn" href="../account/?next=..%2Fopinion%2F">Login / Create Account</a><p class="meta" id="commentAuthMessage"></p></div><p class="meta" style="margin:10px 0">Community guidelines: Be respectful and stay on topic. Harassment, hate speech, threats, spam, obscene or unlawful content, and sharing private information are not allowed. Comments that violate these guidelines may be removed.</p><div id="commentComposer" class="comment-composer" hidden><div class="composer-avatar" id="composerAvatar">R</div><div class="composer-main"><textarea id="commentText" placeholder="Add a comment..." rows="2" maxlength="10000"></textarea><div class="composer-actions"><button class="btn" id="postComment">Comment</button><button class="text-button" id="commentSignOut">Sign out</button></div></div></div><div id="commentList"><div class="empty">Loading comments...</div></div></section></article>';
 const body=document.getElementById("articleContent"),langButton=document.getElementById("lang");
 function showLanguage(lang){const chosen=lang==="hi"?data.content_hi:data.content_en;const fallback=data.content_html||data.content_en||data.content_hi||"";body.innerHTML=DOMPurify.sanitize(chosen||fallback,{USE_PROFILES:{html:true}});document.getElementById("languageNote").textContent=chosen?"":"This version is not available; showing the available version.";if(langButton){langButton.textContent=lang==="en"?"हिन्दी":"English";langButton.dataset.lang=lang}}
 showLanguage(initial);
 void setupComments(data.id);
 if(langButton)langButton.onclick=()=>showLanguage(langButton.dataset.lang==="en"?"hi":"en");
 const key="dharmajnana_opinion_visitor";let visitor=localStorage.getItem(key);if(!visitor){visitor=crypto.randomUUID();localStorage.setItem(key,visitor)}
 const [{count},{data:liked}]=await Promise.all([
  supabase.from("opinion_likes").select("*",{count:"exact",head:true}).eq("article_id",data.id),
  supabase.from("opinion_likes").select("id").eq("article_id",data.id).eq("visitor_key",visitor).maybeSingle()
 ]);
 const like=document.getElementById("like"),likeCount=document.getElementById("likeCount");likeCount.textContent=String(count||0);if(liked){like.classList.add("is-liked");like.setAttribute("aria-label","Liked");like.title="Liked";like.disabled=true}
 like.onclick=async()=>{if(liked){return}const {error:likeError}=await supabase.from("opinion_likes").insert({article_id:data.id,visitor_key:visitor});if(!likeError){likeCount.textContent=String((count||0)+1);like.classList.add("is-liked");like.setAttribute("aria-label","Liked");like.title="Liked";like.disabled=true}else if(likeError.code==="23505"){like.classList.add("is-liked");like.setAttribute("aria-label","Liked");like.title="Liked";like.disabled=true}else{like.title="Like unavailable";like.setAttribute("aria-label","Like unavailable")}};
 document.getElementById("copy").onclick=()=>navigator.clipboard.writeText(location.href);
 document.getElementById("share").onclick=()=>navigator.share?navigator.share({title:data.title,url:location.href}):navigator.clipboard.writeText(location.href);

}
async function setupComments(articleId){
 const authBox=document.getElementById("commentAuth"),composer=document.getElementById("commentComposer"),list=document.getElementById("commentList"),message=document.getElementById("commentAuthMessage");
 let currentUser=null;
 async function refreshAuth(){const {data}=await supabase.auth.getSession();currentUser=data.session?.user||null;authBox.hidden=!!currentUser;composer.hidden=!currentUser;if(currentUser){void ensureProfile();supabase.from("opinion_profiles").select("display_name,avatar_url").eq("user_id",currentUser.id).maybeSingle().then(({data:profile})=>{const avatar=document.getElementById("composerAvatar");avatar.innerHTML=profile?.avatar_url?`<img src="${esc(profile.avatar_url)}" alt="">`:esc(initials(profile?.display_name||currentUser.email||"U"))})}}
 function emailDisplayName(email){const local=String(email||"").split("@")[0].replace(/[._+-]+/g," ").trim();return local?local.split(/\s+/).map(part=>part.charAt(0).toUpperCase()+part.slice(1)).join(" "):"Reader"}
  async function ensureProfile(){const displayName=emailDisplayName(currentUser.email);const {error}=await supabase.from("opinion_profiles").upsert({user_id:currentUser.id,display_name:displayName,updated_at:new Date().toISOString()},{onConflict:"user_id"});if(error)message.textContent="Could not save your commenter name: "+error.message}
 async function loadComments(){
  list.innerHTML='<div class="empty">Loading comments...</div>';
  const {data:rows,error}=await supabase.from("opinion_comments").select("id,user_id,parent_id,body,status,created_at,updated_at").eq("article_id",articleId).order("created_at",{ascending:true});
  if(error){list.innerHTML='<div class="empty">Comments are temporarily unavailable.</div>';return}
  const visible=rows||[];
  const sort=document.getElementById("commentSort")?.value||"newest";
  const ordered=[...visible].sort((a,b)=>sort==="newest"?new Date(b.created_at)-new Date(a.created_at):new Date(a.created_at)-new Date(b.created_at));
  document.getElementById("commentCount").textContent=String(visible.length);
  const ids=[...new Set(visible.map(x=>x.user_id))];let profiles=[];
  if(ids.length){const result=await supabase.from("opinion_profiles").select("user_id,display_name,avatar_url").in("user_id",ids);profiles=result.data||[]}
  const profileMap=new Map(profiles.map(x=>[x.user_id,x]));
  const childrenByParent=new Map();
  for(const item of ordered){const parent=item.parent_id||null;if(!childrenByParent.has(parent))childrenByParent.set(parent,[]);childrenByParent.get(parent).push(item)}
  const initials=name=>String(name||"Reader").trim().split(/\s+/).slice(0,2).map(part=>part[0]||"").join("").toUpperCase();
  function render(parent=null){
   const children=childrenByParent.get(parent)||[];
   return children.map(x=>{
    const profile=profileMap.get(x.user_id),own=currentUser?.id===x.user_id;
    const replies=render(x.id);
    return '<div class="comment-thread"><div class="comment-item">'+(profile?.avatar_url?'<img class="comment-avatar" src="'+esc(profile.avatar_url)+'" alt="">':'<span class="comment-avatar" aria-hidden="true">'+esc(initials(profile?.display_name||"Reader"))+'</span>')+'<div class="comment-content"><div class="comment-author"><strong>'+esc(profile?.display_name||"Reader")+'</strong><small>'+date(x.created_at)+'</small></div><p class="comment-text">'+esc(x.body)+'</p><div class="comment-meta-actions">'+(currentUser?'<button class="comment-link" data-reply="'+x.id+'">Reply</button>':'')+(own?'<button class="comment-link" data-edit-comment="'+x.id+'">Edit</button><button class="comment-link" data-delete-comment="'+x.id+'">Delete</button>':'')+'</div><div class="reply-slot" id="reply-'+x.id+'"></div></div></div>'+(replies?'<div class="comment-replies">'+replies+'</div>':'')+'</div>';
   }).join("");
  }
  list.innerHTML=render()||'<div class="empty">No comments yet. Start the discussion.</div>';
  list.querySelectorAll("[data-reply]").forEach(b=>b.onclick=()=>{const slot=document.getElementById("reply-"+b.dataset.reply);if(slot.innerHTML){slot.innerHTML="";return}slot.innerHTML='<div class="reply-form"><textarea rows="2" maxlength="10000" placeholder="Write a reply..."></textarea><button class="btn" type="button">Reply</button><button class="text-button" type="button">Cancel</button></div>';const form=slot.firstElementChild,area=form.querySelector("textarea"),buttons=form.querySelectorAll("button");buttons[0].onclick=()=>{if(area.value.trim())post(area.value.trim(),b.dataset.reply)};buttons[1].onclick=()=>slot.innerHTML="";area.focus()});
  list.querySelectorAll("[data-edit-comment]").forEach(b=>b.onclick=async()=>{const row=visible.find(x=>x.id===b.dataset.editComment);const body=prompt("Edit your comment",row?.body||"");if(body?.trim()){const {error}=await supabase.from("opinion_comments").update({body:body.trim()}).eq("id",row.id);if(error)message.textContent=error.message;else await loadComments()}});
  list.querySelectorAll("[data-delete-comment]").forEach(b=>b.onclick=async()=>{if(!confirm("Delete this comment?"))return;const {error}=await supabase.from("opinion_comments").delete().eq("id",b.dataset.deleteComment);if(error)message.textContent=error.message;else await loadComments()});
 }
 async function post(body,parentId=null){const {error}=await supabase.from("opinion_comments").insert({article_id:articleId,user_id:currentUser.id,parent_id:parentId,body,status:"approved"});if(error){message.textContent=error.message;return}message.textContent="Your comment has been published.";document.getElementById("commentText").value="";await loadComments()}

 document.getElementById("commentSignOut").onclick=async()=>{await supabase.auth.signOut();await refreshAuth()};
 document.getElementById("postComment").onclick=()=>{const body=document.getElementById("commentText").value.trim();if(body)post(body)};document.getElementById("commentSort").onchange=loadComments;
 void loadComments();
 void refreshAuth();
}
function url(s){return "./?article="+encodeURIComponent(s)}function date(v){return v?new Date(v).toLocaleDateString(undefined,{day:"numeric",month:"long",year:"numeric"}):""}function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
