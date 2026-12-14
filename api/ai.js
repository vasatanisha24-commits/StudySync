// Vercel Node function. AI is restricted to an explicit email allowlist.
export default async function handler(req,res){
 if(req.method!=='POST')return res.status(405).json({error:'POST required'});
 const {GEMINI_API_KEY,FIREBASE_WEB_API_KEY,AI_ALLOWED_EMAILS,GEMINI_MODEL}=process.env;
 if(!GEMINI_API_KEY||!FIREBASE_WEB_API_KEY||!AI_ALLOWED_EMAILS||!GEMINI_MODEL)return res.status(503).json({error:'AI has not been configured by the site owner.'});
 try{let token=req.headers.authorization?.match(/^Bearer (.+)$/)?.[1];if(!token)return res.status(401).json({error:'Sign in first'});
 let check=await fetch('https://identitytoolkit.googleapis.com/v1/accounts:lookup?key='+encodeURIComponent(FIREBASE_WEB_API_KEY),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({idToken:token})});let account=(await check.json()).users?.[0];if(!check.ok||!account?.emailVerified)return res.status(401).json({error:'Verified account required'});
 if(!AI_ALLOWED_EMAILS.split(',').map(x=>x.trim().toLowerCase()).includes(account.email.toLowerCase()))return res.status(403).json({error:'AI access is restricted to approved demo accounts.'});
 let prompt=req.body?.prompt;if(typeof prompt!=='string'||!prompt.trim()||prompt.length>4000)return res.status(400).json({error:'Enter a question under 4000 characters.'});
 let r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(GEMINI_MODEL)+':generateContent',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':GEMINI_API_KEY},body:JSON.stringify({systemInstruction:{parts:[{text:'You are a student study assistant. Give accurate concise educational help. If asked for JSON return only valid JSON.'}]},contents:[{parts:[{text:prompt}]}],generationConfig:{maxOutputTokens:1200}})});let j=await r.json();if(!r.ok)return res.status(502).json({error:'AI provider unavailable or quota exceeded. Check model and quota.'});let text=j.candidates?.[0]?.content?.parts?.map(p=>p.text||'').join('');return res.status(200).json({text:text||'No response generated.'});
 }catch{return res.status(500).json({error:'AI request failed.'})}
}
