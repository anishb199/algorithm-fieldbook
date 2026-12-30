const fs=require('fs'),cards=require('./src/topics.cjs')
const advanced=[...require('./src/advanced.cjs'),...require('./src/systems.cjs')]
cards.push(...advanced)
const variants=require('./src/templates.cjs')
const langs=['C#','Java']
for(let i=0;i<2;i++){
const convert=s=>s.replace(/\[([^\[\]|]+)\|([^\[\]|]+)\]/g,(_,a,b)=>i?b:a).replaceAll('for@',i?'for':'foreach').replaceAll('@',i?':':'in').replaceAll('#',i?'length':'Length').replaceAll('bool',i?'boolean':'bool')
for(const c of cards)if(c.code)c[i]=(c.code.includes('class]')?'':'static ')+convert(c.code).replace('~x~','[x]')
let src=(i?'import java.util.*;':'using System;\nusing System.Collections.Generic;')+'\npublic class Guide {\n'+cards.map(c=>'    // '+c.title+'\n    '+c[i].replaceAll('\n','\n    ')).join('\n\n')+variants.map(v=>'\n    // '+v.title+'\n    '+v.code[i].replaceAll('\n','\n    ')).join('')+'\n    public static void '+(i?'main(String[] args)':'Main()')+' {\n'+cards.map(c=>'        if (!('+c.test+')) throw new '+(i?'RuntimeException':'Exception')+'("'+c.title+'");').join('\n')+'\n        '+(i?'System.out.println':'Console.WriteLine')+'("' + cards.length + ' checks passed");\n    }\n}\n'
fs.writeFileSync('outputs/Guide.'+(i?'java':'cs'),src)
}

const read=f=>fs.readFileSync('src/'+f,'utf8')
const traces=require('./src/traces.cjs')
const rows=read('recall.txt').trim().split(/\r?\n/)
const references=["https://algs4.cs.princeton.edu/cheatsheet/","https://algs4.cs.princeton.edu/41graph/","https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/architectural-principles","https://refactoring.guru/design-patterns/catalog","https://dev.java/learn/","https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/","https://usaco.guide/silver/two-pointers","https://usaco.guide/silver/prefix-sums","https://usaco.guide/gold/intro-dp","https://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD831.html","https://algs4.cs.princeton.edu/","https://opendatastructures.org/ods-java/","https://learn.microsoft.com/en-us/dotnet/csharp/","https://learn.microsoft.com/en-us/dotnet/standard/threading/interlocked-operations","https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/CompletableFuture.html","https://www.baeldung.com/solid-principles"]
const names=['','','Microsoft · Architecture','Design patterns catalog','Dev.java · Tutorials','','USACO · Two pointers','USACO · Prefix sums','USACO · Dynamic programming','Dijkstra · Indexing','','Open Data Structures','','','','SOLID · Java examples']
names[12]='Microsoft · C# guide'
names[14]='Oracle · CompletableFuture'
const groups=['Analysis','Data structures','Algorithm patterns','Coding interview']
const edges=['Bits(1)==1','Sum(new int[]{},0)==0','Pairs(1)==0','Frequency(new int[]{},8)==0','!Find(new Node(1),2)','Join(new int[]{2})==0','Distance(new int[][]{new int[]{},new int[]{}},0,1)==-1','!Matrix(2,new int[][]{new int[]{0,1}})[1][0]','FirstJob(new int[]{})==-1','Sort(new int[]{2,2,1})[0]==1','Search(new int[]{4},5)==-1','Lower(new int[]{1,2},3)==2','Longest(new int[]{0,0,1},0)==2','Waits(new int[]{2,2})[0]==0','Kth(new int[]{-2,-5},1)==-2','!Subset(new int[]{1,2},0,4)','!PairSum(new int[]{1,2},4)','Prefix(new int[]{})[0]==0','MoveZeros(new int[]{0,0})[1]==0','Reverse(new Link(7,null)).value==7','Blocks(new int[][]{})==0','Best(new int[]{})==0','!Balanced("]") && Balanced("")','Share(new int[]{0,1})==7','Unique(new int[]{})==0']
const links6=["https://learn.microsoft.com/en-us/dotnet/csharp/linq/get-started/introduction-to-linq-queries","https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html","https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/records","https://dev.java/learn/records/","https://learn.microsoft.com/en-us/dotnet/standard/generics/covariance-and-contravariance","https://dev.java/learn/generics/wildcards/","https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/statements/lock","https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Optional.html","https://www.omg.org/spec/UML/2.5.1","https://refactoring.guru/design-patterns/catalog"]
for(const a of advanced)rows.push([a.title,a.cue,a.rule,a.trap,a.prompt,a.solution].join('|'))
if(rows.length!==cards.length)throw Error('Missing editorial data')
const data=cards.map((c,i)=>{
 const [title,cue,rule,trap,prompt,solution]=rows[i].split('|')
 const lesson=c.lesson||traces[i]
 if(!lesson?.frames.length||!solution||!c[0]||!c[1])throw Error('Incomplete topic '+i)
 const ids=i>=33?[3]:i>=28?[15,2]:i>=23?[12,4,...(i===26?[14]:[])]:[12,16].includes(i)?[6]:i===17?[7]:i===21?[8]:[10,11].includes(i)?[9,11]:[11]
 return {title,cue,rule,trap,prompt,solution,lesson,drill:c.drill,sql:c.sql,refs:c.source?c.source:c.drill?(i>=48?[['OMG · UML 2.5.1',links6[8]]]:i>=43?[['Design patterns',links6[9]]]:[...c.refs.map(n=>[n%2?'Java reference':'C# reference',links6[n]]),[names[12],references[12]],[names[4],references[4]]]):ids.map(n=>[names[n],references[n]]),group:c.group||groups[i<3?0:i<9?1:i<18?2:3],desc:c.desc,cost:c.cost,code:[c[0],c[1]],test:c.test,edge:edges[i],q:c.q,answer:c.answer,alias:c.title}
})
for(const t of data)for(const [name,url] of t.refs)if(typeof name!=='string'||!url?.startsWith('https://'))throw Error(t.title+' invalid reference')
for(const ext of ['java','cs']){
 const path='outputs/Guide.'+ext
 const extra=edges.concat(variants.map(v=>v.check[ext==='cs'?0:1])).map((expr,i)=>'        if (!('+expr+')) throw new '+(ext==='cs'?'Exception':'RuntimeException')+'("Edge '+i+'");').join('\n')
 fs.writeFileSync(path,fs.readFileSync(path,'utf8').replace('        '+(ext==='cs'?'Console.WriteLine':'System.out.println')+'("'+cards.length+' checks passed");',extra+'\n        '+(ext==='cs'?'Console.WriteLine':'System.out.println')+'("'+(edges.length+cards.length+variants.length)+' checks passed");'))
}
const js='const variants='+JSON.stringify(variants)+';\nconst topics='+JSON.stringify(data).replaceAll('<','\\u003c')+';\n'+read('steps.js')+'\n'+read('app.js')+'\n'+read('practice.js')+'\n'+read('review.js')+'\n'+read('labs.js')+'\n'+read('listen.js')+'\n'+read('training.js')+'\npage()'
new Function(js)
const html=read('shell.html').replace('/* STYLE */',()=>read('dark.css')).replace('/* APP */',()=>js)
for(const path of ['index.html','outputs/Fieldbook.html','outputs/Interview-Fieldbook.html'])fs.writeFileSync(path,html)


