// index.html → dist/index.html : কিতাবের তালিকা সরাসরি HTML-এ বসায় (গুগল ও লিংক প্রিভিউর জন্য)
const fs=require('fs');let html=fs.readFileSync('index.html','utf8');
const js=html.match(/<script>\n\{\n([\s\S]*?)\n\}\n<\/script>/)[1];
const els={};const el=id=>els[id]||(els[id]={innerHTML:"",textContent:"",style:{},value:"",addEventListener(){},focus(){},setAttribute(){},dataset:{}});
global.document={getElementById:el,querySelectorAll:()=>[],querySelector:()=>null,addEventListener(){},documentElement:{},title:""};
global.navigator={language:"bn"};global.localStorage={getItem:()=>null,setItem(){}};global.location={hash:""};
eval(js);
for(const id of ["stats","shelf","legend","chips","list"])
  html=html.replace(`<!--S:${id}--><!--E:${id}-->`,()=>els[id].innerHTML);
fs.mkdirSync('dist',{recursive:true});fs.writeFileSync('dist/index.html',html);
console.log('prerendered',(html.match(/<article class="card"/g)||[]).length-1,'cards');
