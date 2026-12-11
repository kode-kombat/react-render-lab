import React,{StrictMode,useState,useRef,useEffect}from'react';
import{createRoot}from'react-dom/client';
window.proof={bad:{logs:[],commits:0},good:{logs:[],commits:0},combined:{logs:[],commits:0}};
function Bad(){
 const clicks=useRef(0);
 useEffect(()=>{window.proof.bad.commits++});
 function logClick(){clicks.current+=1;window.proof.bad.logs.push(clicks.current);console.log(clicks.current)}
 return <section data-mode="bad"><h2>Deliberately incorrect UI pattern</h2><p>Do not render mutable ref data as recommended state.</p><output>{clicks.current}</output><button onClick={logClick}>Increment ref only</button></section>
}
function Good({combined=false}){
 const[count,setCount]=useState(0),clicks=useRef(0),input=useRef(null);
 const mode=combined?'combined':'good';
 useEffect(()=>{window.proof[mode].commits++});
 function logHidden(){clicks.current+=1;window.proof[mode].logs.push(clicks.current);console.log(clicks.current)}
 function addVisible(){setCount(n=>n+1)}
 function both(){logHidden();setCount(n=>n+1)}
 function focusInput(){input.current?.focus()}
 return <section data-mode={mode}><h2>{combined?'One event, two responsibilities':'Correct state display and event refs'}</h2><p>Visible state: <output>{count}</output></p><button onClick={addVisible}>Add visible count</button><button onClick={logHidden}>Log hidden click</button>{combined&&<button onClick={both}>Change ref and state</button>}<input ref={input} aria-label={mode+' input'}/><button onClick={focusInput}>Focus input</button></section>
}
function App(){return <main><h1>Watson's ref and state experiment</h1><p>The first component intentionally demonstrates a bad render-time ref read. Correct components read current only in event handlers. Instrumentation never schedules a state update. React {React.version}.</p><Bad/><Good/><Good combined/></main>}
createRoot(document.getElementById('root')).render(<StrictMode><App/></StrictMode>);
