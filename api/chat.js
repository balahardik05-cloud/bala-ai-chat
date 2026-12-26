export default async function handler(req,res){
 if(req.method!=='POST') return res.status(405).json({error:'POST only'});
 const q=(req.body&&req.body.q)||'';
 const key=process.env.GEMINI_API_KEY;
 const r=await fetch('https://generativelanguage.googleapis.com/v1beta/interactions',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':key},body:JSON.stringify({model:'gemini-3.1-flash-lite',input:'You are Bala AI. Reply in same language, Tanglish if user uses Tanglish. '+q})});
 const d=await r.json();
 const text=d.output_text||d.output?.[0]?.content?.[0]?.text||d.candidates?.[0]?.content?.parts?.map(p=>p.text).join('')||JSON.stringify(d).slice(0,500);
 res.json({text});
}
