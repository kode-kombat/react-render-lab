import React,{StrictMode,useState,useEffect}from'react';
import{createRoot}from'react-dom/client';
window.proof={broken:{},fixed:{},two:{}};
function List({mode,title}){
 const[items,setItems]=useState(['Milk']);
 const[refresh,setRefresh]=useState(0);
 useEffect(()=>{const p=window.proof[mode];p.initial??=items;p.committed=items;p.committedContents=[...items]},[items,mode]);
 function addBread(){
  const p=window.proof[mode];p.before=items;p.beforeContents=[...items];
  if(mode==='broken'){
   const before=items;
   items.push('Bread');
   console.log(Object.is(before,items));
   p.sameAtHandler=Object.is(before,items);p.afterContents=[...items];
   setItems(items);
  }else{
   setItems(previous=>[...previous,'Bread']);
   if(mode==='two')setItems(previous=>[...previous,'Bread']);
  }
 }
 return <section data-mode={mode}><h2>{title}</h2><p>Displayed list: <output data-items>{items.join(', ')}</output></p><button onClick={addBread}>Add Bread</button><button onClick={()=>setRefresh(n=>n+1)}>Rerender another label</button><p>Separate label: <output data-refresh>{refresh}</output></p></section>
}
function App(){return <main><h1>Hermione's React list</h1><p>Independent fresh arrays. Broken mutation is a deliberately incorrect teaching comparison. Instrumentation records references outside React UI state; it does not itself trigger renders. React {React.version}.</p><List mode="broken" title="Deliberate mutation bug"/><List mode="fixed" title="Pure new-array updater"/><List mode="two" title="Two queued additions"/></main>}
createRoot(document.getElementById('root')).render(<StrictMode><App/></StrictMode>);
