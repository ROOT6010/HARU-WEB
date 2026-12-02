'use client';
import {useState} from 'react';
export default function CopyGuide({text}){
  const [status,setStatus]=useState('');
  const [fallback,setFallback]=useState(false);
  async function copy(){
    try{await navigator.clipboard.writeText(text);setFallback(false);setStatus('준비 목록을 복사했어요.');}
    catch{setFallback(true);setStatus('아래 목록을 선택해 복사해 주세요.');}
  }
  return <div className="copyGuide"><button type="button" className="primary" onClick={copy}>사진 준비 목록 복사</button>
    <p className="copyStatus" role="status">{status}</p>{fallback&&<textarea readOnly aria-label="복사할 준비 목록" value={text} onFocus={e=>e.target.select()}/>}</div>;
}
