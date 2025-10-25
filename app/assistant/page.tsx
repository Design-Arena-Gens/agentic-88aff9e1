"use client";
import { useState } from 'react';

export default function AssistantPage() {
  const [messages, setMessages] = useState<{ role: 'user'|'assistant'; content: string }[]>([]);
  const [input, setInput] = useState('Which product was most profitable last week?');

  async function send() {
    const q = input.trim();
    if (!q) return;
    setMessages((m)=> [...m, { role:'user', content: q }]);
    setInput('');
    const res = await fetch('/api/assistant', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ q }) });
    const data = await res.json();
    setMessages((m)=> [...m, { role:'assistant', content: data.a ?? 'No answer.' }]);
  }

  return (
    <div style={{maxWidth:720,margin:'0 auto',display:'grid',gap:12}}>
      <h1>AI Business Assistant</h1>
      <div style={{border:'1px solid #eee',minHeight:200,padding:12,borderRadius:8,display:'grid',gap:8}}>
        {messages.map((m,i)=> (
          <div key={i} style={{display:'flex',justifyContent:m.role==='user'?'flex-end':'flex-start'}}>
            <div style={{background:m.role==='user'?'#111':'#f5f5f5',color:m.role==='user'?'#fff':'#111',padding:'8px 12px',borderRadius:12,maxWidth:'80%'}}>{m.content}</div>
          </div>
        ))}
      </div>
      <div style={{display:'flex',gap:8}}>
        <input value={input} onChange={(e)=>setInput(e.target.value)} placeholder="Ask anything..." style={{flex:1,padding:10}}/>
        <button onClick={send}>Ask</button>
      </div>
      <div style={{fontSize:12,color:'#666'}}>Uses local analytics for demo. Add OPENAI_API_KEY to env to enable LLM.</div>
    </div>
  );
}
