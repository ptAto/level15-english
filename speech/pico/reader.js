// Loaded only when a browser lacks an English voice or the learner selects local speech.
import createPico from './svoxpico.js';

async function init(){
 const files=['en-US_ta.bin','en-US_lh0_sg.bin'];
 const [m,...data]=await Promise.all([createPico(),...files.map(async file=>{
   const r=await fetch(new URL(file,import.meta.url));
   if(!r.ok)throw Error('Missing voice resource');
   return new Uint8Array(await r.arrayBuffer());
 })]);
 function check(status){if(status!==0)throw Error('Pico error '+status)}
 const encoder=new TextEncoder();
 const memorySize=3*1024*1024;
 const memory=m._malloc(memorySize),ptr=m._malloc(4),name=m._malloc(256);
 const text=m._malloc(2048),pcm=m._malloc(8192),size=m._malloc(2),type=m._malloc(2);
 function put(address,string){
   const bytes=encoder.encode(string+'\0');
   if(bytes.length>2048)throw Error('Phrase too long');
   m.HEAPU8.set(bytes,address);
   return bytes.length;
 }
 check(m._pico_initialize(memory,memorySize,ptr));
 const system=m.HEAPU32[ptr>>2],voice=m._malloc(32);
 put(voice,'english');
 check(m._pico_createVoiceDefinition(system,voice));
 files.forEach((file,i)=>{
   m.FS.writeFile('/'+file,data[i]);
   put(text,'/'+file);
   check(m._pico_loadResource(system,text,ptr));
   check(m._pico_getResourceName(system,m.HEAPU32[ptr>>2],name));
   check(m._pico_addResourceToVoiceDefinition(system,voice,name));
 });
 check(m._pico_newEngine(system,voice,ptr));
 const engine=m.HEAPU32[ptr>>2];
 return phrase=>{
   check(m._pico_resetEngine(engine,0));
   const length=put(text,phrase.replace(/[“”]/g,'"').replace(/[‘’]/g,"'").replace(/[–—]/g,', ').replace(/[<>]/g,' '));
   const blocks=[];
   let count=0;
   for(let offset=0;offset<length;){
     check(m._pico_putTextUtf8(engine,text+offset,length-offset,size));
     const accepted=m.HEAP16[size>>1];
     if(accepted<=0)throw Error('Invalid input');
     offset+=accepted;
     for(let step=0;;step++){
       const status=m._pico_getData(engine,pcm,8192,size,type);
       if((status!==200&&status!==201)||step>400000)throw Error('Voice engine failed');
       const n=m.HEAP16[size>>1]/2;
       if(n){blocks.push(m.HEAP16.slice(pcm>>1,(pcm>>1)+n));count+=n}
       if(status===200)break;
     }
   }
   if(!count)throw Error('Empty speech');
   const samples=new Float32Array(count);
   let i=0;
   for(const block of blocks)for(const value of block)samples[i++]=value/32768;
   return samples;
 };
}
let ready;
self.onmessage=async ({data:{id,phrase}})=>{
 try{
   const speak=await (ready??=init());
   const samples=speak(phrase);
   self.postMessage({id,samples},[samples.buffer]);
 }catch{ready=null;self.postMessage({id,error:true})}
};
