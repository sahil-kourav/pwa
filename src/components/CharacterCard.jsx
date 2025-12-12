import React from 'react';

export default function CharacterCard({name,role,emoji}){
  return (
    <div className="char">
      <div className="avatar">{emoji}</div>
      <div>
        <div style={{fontWeight:700}}>{name}</div>
        <div className="small">{role}</div>
        <div style={{marginTop:8}}><button className="btn" style={{padding:'6px 10px'}}>Invite</button></div>
      </div>
    </div>
  );
}
