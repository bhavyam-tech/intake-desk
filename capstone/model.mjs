// Multinomial naive Bayes trained on synthetic, labelled requests.
const examples={
 Documents:['upload transcript certificate','missing transcript page','degree certificate correction','portfolio document attachment','mark sheet upload','incorrect name on certificate'],
 Funding:['stipend payment date','scholarship tuition award','travel reimbursement receipt','missing financial aid','funding award letter','unpaid stipend claim'],
 Interviews:['interview time clash','reschedule interview slot','remote interview link','panel schedule change','meeting time zone','interview invitation missing']
};
const words=s=>s.toLowerCase().match(/[a-z]+/g)||[];
const vocab=new Set(Object.values(examples).flat().flatMap(words));
const classes=Object.entries(examples).map(([name,rows])=>{const tokens=rows.flatMap(words),counts=new Map();for(const w of tokens)counts.set(w,(counts.get(w)||0)+1);return {name,counts,total:tokens.length};});
export function triage(text){
 const tokens=words(text).filter(w=>vocab.has(w));if(!tokens.length)return {category:'Manual review',signals:[]};
 const ranked=classes.map(c=>({name:c.name,score:tokens.reduce((s,w)=>s+Math.log(((c.counts.get(w)||0)+1)/(c.total+vocab.size)),0)})).sort((a,b)=>b.score-a.score);
 return {category:ranked[0].score-ranked[1].score<0.65?'Manual review':ranked[0].name,signals:[...new Set(tokens)]};
}
export function handoff(category,summary){return category+' desk — '+summary.trim();}