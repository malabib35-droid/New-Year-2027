export default async function handler(req,res){
 const url=req.query.url;
 if(!url) return res.status(400).json({error:'missing url'});
 try{
  const r=await fetch('https://is.gd/create.php?format=json&url='+encodeURIComponent(url));
  const d=await r.json();
  return res.status(200).json({short:d.shorturl||null});
 }catch(e){ return res.status(200).json({short:null}); }
}
