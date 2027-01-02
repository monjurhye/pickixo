const btn=document.querySelector('#download'),msg=document.querySelector('#msg');
document.querySelectorAll('audio').forEach(a=>a.onplay=()=>document.querySelectorAll('audio').forEach(b=>{if(b!==a)b.pause()}));
btn.onclick=async()=>{
 btn.disabled=true;
 try{
 const data=[];
 for(const i of [0,1]){
 msg.textContent='ডাউনলোড হচ্ছে… '+(i+1)+'/2';
 const response=await fetch('/voice14-'+i+'.bin');
 if(!response.ok)throw Error();
 data.push(await response.arrayBuffer());
 }
 const blob=new Blob(data,{type:'application/zip'});
 const sum=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await blob.arrayBuffer())),n=>n.toString(16).padStart(2,'0')).join('');
 if(sum!=='18e50036a1188a2752242a2a4994bddc6edcee5c642b0a3214ce328db73d8432')throw Error();
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='Pickixo-Voice-AI-Free-v1.4.zip';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),90000);msg.textContent='ফাইল প্রস্তুত। ডাউনলোড ফোল্ডার দেখুন।';
 }catch(e){msg.textContent='ডাউনলোড হয়নি। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।'}finally{btn.disabled=false}
}
