"use strict";
const $=id=>document.getElementById(id);
const greeting="Hei! Jeg kan hjelpe deg med levering, retur, betaling, konto og kontaktinformasjon. Hva lurer du på?";
let pending=false,lastResponse=null,controller=null,revision=0;
function appendMessage(role,text,data={}){
  const el=document.createElement("article");el.className="bubble "+role+(data.error?" error":"");
  const label=document.createElement("span");label.className="bubble-label";label.textContent=role==="user"?"DU":"HELPDESK AI";
  const p=document.createElement("p");p.textContent=text;el.append(label,p);
  if(data.mode){const mode=document.createElement("p");mode.className="mode";mode.textContent=data.mode==="live-ai"?"AI-generert svar · vurder før bruk":"Ingen relevant artikkel – ingen AI-forespørsel";el.append(mode);}
  for(const source of data.sources||[]){const chip=document.createElement("span");chip.className="source-chip";chip.textContent=source.id+" · "+source.title;el.append(chip);}
  $("conversation").append(el);$("conversation").scrollTop=$("conversation").scrollHeight;return el;
}
function setBusy(b){pending=b;$("send").disabled=b;$("send").textContent=b?"Henter AI-svar …":"Send spørsmål ↑";}
function status(message,error=false){$("status").textContent=message;$("status").classList.toggle("error",error);}
function count(){$("counter").textContent=$("question").value.length+"/500";}
function fill(text){$("question").value=text;count();$("question").focus();}
$("question").addEventListener("input",count);
document.querySelectorAll("[data-question]").forEach(b=>b.addEventListener("click",()=>fill(b.dataset.question)));
$("reset").addEventListener("click",()=>{revision++;controller?.abort();setBusy(false);$("conversation").replaceChildren();appendMessage("assistant",greeting);$("question").value="";count();lastResponse=null;$("json").hidden=true;$("json").textContent="";$("view-json").disabled=true;$("view-json").textContent="Vis siste JSON-response";$("telemetry").replaceChildren();const label=document.createElement("span"),strong=document.createElement("strong");label.textContent="API-status";strong.textContent="Ingen forespørsel sendt";$("telemetry").append(label,strong);status("");});
function telemetry(text){const node=$("telemetry").querySelector("strong");if(node)node.textContent=text;}
$("ask-form").addEventListener("submit",async event=>{
  event.preventDefault();if(pending)return;const question=$("question").value.trim();
  if(question.length<3){status("Skriv minst tre tegn.",true);return;}
  const current=++revision;const requestController=new AbortController();controller=requestController;
  appendMessage("user",question);$("question").value="";count();status("");setBusy(true);telemetry("Sender POST /api/ask …");
  const loading=appendMessage("assistant","Henter svar fra kunnskapsbasen …");const timeout=setTimeout(()=>requestController.abort(),30000);
  try{
    const response=await fetch("./api/ask",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question}),signal:requestController.signal});
    const data=await response.json();if(current!==revision)return;
    lastResponse={httpStatus:response.status,...data};$("view-json").disabled=false;$("json").textContent=JSON.stringify(lastResponse,null,2);loading.remove();
    if(!response.ok){appendMessage("assistant",data.error||"Forespørselen kunne ikke behandles.",{error:true});telemetry("HTTP "+response.status+" · forespørsel avvist");status("Prøv igjen senere.",true);return;}
    appendMessage("assistant",data.answer,data);telemetry("HTTP "+response.status+" · "+(data.elapsedMs||0)+" ms · "+(data.mode==="live-ai"?"AI-response":"Ingen AI-kall"));
  }catch(error){if(current!==revision)return;loading.remove();appendMessage("assistant",error.name==="AbortError"?"Forespørselen tok for lang tid. Prøv igjen.":"API-et er ikke tilgjengelig. Demoen må publiseres på Cloudflare med AI-bindingen.",{error:true});telemetry("Ingen gyldig response");status("Kunne ikke koble til tjenesten.",true);}
  finally{clearTimeout(timeout);if(current===revision)setBusy(false);}
});
$("view-json").addEventListener("click",()=>{if(!lastResponse)return;$("json").hidden=!$("json").hidden;$("view-json").textContent=$("json").hidden?"Vis siste JSON-response":"Skjul JSON-response";});
async function initialize(){
  try{const res=await fetch("./api/health");const info=await res.json();if(!res.ok||info.status!=="ready")throw Error();$("health").classList.add("ready");$("health").lastChild.textContent="AI konfigurert";}
  catch{$("health").classList.add("failed");$("health").lastChild.textContent="API ikke koblet til";}
  try{const res=await fetch("./api/knowledge");const data=await res.json();if(!res.ok)throw Error();$("articles").replaceChildren();for(const article of data.articles){const d=document.createElement("details"),s=document.createElement("summary"),id=document.createElement("span"),title=document.createElement("span"),p=document.createElement("p");id.className="article-id";id.textContent=article.id;title.textContent=article.title;p.textContent=article.text;s.append(id,title);d.append(s,p);$("articles").append(d);}}
  catch{$("articles").textContent="Kunnskapsbasen blir tilgjengelig når backend er publisert.";}
}
initialize();
