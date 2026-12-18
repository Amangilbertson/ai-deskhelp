export const COMPANY = "Nordlys Teknologi (fiktivt demoselskap)";
export const ARTICLES = [
  {id:"KB-01",title:"Levering og sporing",keywords:["lever","frakt","send","pakke","spor","bestilling","ordren"],text:"Standardlevering tar 2–5 virkedager etter at bestillingen er sendt. En sporingslenke sendes på e-post når pakken sendes. Hvis pakken ikke kommer innen fem virkedager, kontakt kundeservice. Ikke oppgi et faktisk ordrenummer i demoen."},
  {id:"KB-02",title:"Retur og angrerett",keywords:["retur","return","angre","bytte","tilbakebetaling","refusjon"],text:"I dette fiktive selskapet kan ubrukte varer returneres innen 30 dager etter mottak. Kunden må starte retur via kundeservice og få instruksjoner. Tilbakebetaling behandles innen 5–10 virkedager etter registrert retur. Dette er demovilkår, ikke juridisk rådgivning."},
  {id:"KB-03",title:"Konto og passord",keywords:["passord","innlogging","logge","konto","bruker"],text:"Velg Glemt passord på innloggingssiden. En lenke sendes til registrert e-postadresse hvis kontoen finnes. Sjekk søppelpost hvis e-posten ikke kommer. Kontakt kundeservice ved fortsatt problemer. Kundeservice ber aldri om passord eller engangskoder."},
  {id:"KB-04",title:"Betaling og kvittering",keywords:["betal","faktura","kvittering","kort","vipps"],text:"Demoens nettbutikk støtter kort og Vipps. Kvitteringen sendes på e-post etter bekreftet betaling. Ved manglende kvittering, sjekk søppelpost og kontakt kundeservice. Del aldri kortnummer, PIN eller bankinformasjon i chatten."},
  {id:"KB-05",title:"Åpningstider og kontakt",keywords:["åpning","åpent","kontakt","service","telefon","e-post","epost","helg"],text:"Fiktiv kundeservice er åpen mandag–fredag kl. 09–16, unntatt helligdager. Kontakt skjer via skjemaet i nettbutikken. Demoen kan ikke sende inn forespørsler eller opprette saker."},
  {id:"KB-06",title:"Garanti og feil",keywords:["garanti","reklamasjon","reklamere","defekt","ødelagt","feil","virker ikke","fungerer ikke"],text:"Ved feil på en vare: beskriv problemet til kundeservice. Kundeservice vurderer videre håndtering manuelt. Assistenten kan ikke avgjøre garantisaker, godkjenne refusjon eller love erstatning."}
];
export function findArticles(question) {
  const q=question.toLocaleLowerCase("nb-NO");
  return ARTICLES.map(a=>({a,score:a.keywords.reduce((n,k)=>n+(q.includes(k)?1:0),0)}))
    .filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,3).map(x=>x.a);
}
