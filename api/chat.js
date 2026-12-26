export default async function handler(req,res){
 if(req.method!=='POST') return res.status(405).json({error:'POST only'});
 const q=(req.body&&req.body.q)||'';
 const key=process.env.GEMINI_API_KEY;
 if(!key) return res.status(500).json({error:'GEMINI_API_KEY missing'});
 const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':key},body:JSON.stringify({contents:[{parts:[{text:'You are Bala AI, friendly assistant. Reply in same language as user, Tanglish if user uses Tanglish. Question: '+q}]}]})});
 const d=await r.json();
 const text=d?.candidates?.[0]?.content?.parts?.map(p=>p.text).join('')||'Sorry, try again.';
 res.json({text,debug:d?.error?.message||r.status});
}
