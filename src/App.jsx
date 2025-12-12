import React from 'react';
import './index.css';
import Header from './components/Header';
import Footer from './components/Footer';
import CharacterCard from './components/CharacterCard';

export default function App(){
  const chars = [
    {name:'Pip',role:'Guide',emoji:'😊'},
    {name:'Zee',role:'Helper',emoji:'😄'},
    {name:'Boop',role:'Buddy',emoji:'😺'},
  ];

  return (
    <div>
      <div className="container">
        <Header />

        <main className="card hero">
          <div className="left">
            <h2 style={{margin:'0 0 8px 0'}}>Simple Cartoon Web App</h2>
            <p className="small">A friendly, easy-to-read layout. No flashy modern styles — just clean and simple.</p>

            <div style={{marginTop:12}}>
              <a href="#" className="btn">Open</a>
              <a href="#" style={{marginLeft:8}} className="small">Learn more</a>
            </div>
          </div>

          <div className="right card" style={{textAlign:'center'}}>
            <div style={{fontSize:30}}>✦</div>
            <div className="small" style={{marginTop:6}}>Light and familiar</div>
          </div>
        </main>

        <section style={{marginTop:16}}>
          <h3 style={{margin:'6px 0'}}>Characters</h3>
          <div className="grid">
            {chars.map((c)=> (
              <CharacterCard key={c.name} {...c} />
            ))}
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}
