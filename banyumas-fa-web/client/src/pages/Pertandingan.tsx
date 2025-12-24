import React, { useState } from "react";

const matches = [
  { vs:"Persibas Banyumas vs Persibas Banjarnegara", date:"30 Apr 2024", time:"15:00 WIB", stadium:"Stadion Satria Purwokerto", leftLogo:"/logo.png", rightLogo:"/images/teams/opponent.png" }
];

const standings = [
  { pos:1, team:"PSIM Wonosobo", gp:3, w:2,d:1,l:0, pts:7 },
  { pos:2, team:"Persibangga Purbalingga", gp:3, w:2,d:0,l:1, pts:6 },
  { pos:3, team:"Persibara Banjarnegara", gp:3, w:1,d:0,l:2, pts:3 },
  { pos:4, team:"Persibas Banyumas", gp:3, w:0,d:1,l:2, pts:1 }
];

export default function Pertandingan(){
  const [tab,setTab] = useState("jadwal");
  return (
    <section className="content">
      <div className="tab-list">
        <button className={tab==="jadwal"?"tab active":"tab"} onClick={()=>setTab("jadwal")}>Jadwal</button>
        <button className={tab==="klasemen"?"tab active":"tab"} onClick={()=>setTab("klasemen")}>Klasemen</button>
      </div>

      {tab==="jadwal" && (
        <div className="match-list">
          {matches.map((m,i)=>(
            <div className="match-card" key={i}>
              <div className="match-logos">
                <img src={m.leftLogo} alt="" />
                <img src={m.rightLogo} alt="" />
              </div>
              <div className="match-info">
                <h3>Next Match</h3>
                <div>{m.stadium}</div>
                <div>{m.date} · {m.time}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab==="klasemen" && (
        <table className="standings-table">
          <thead><tr><th>No</th><th>Team</th><th>GP</th><th>W</th><th>D</th><th>L</th><th>PTS</th></tr></thead>
          <tbody>
            {standings.map(s=>(
              <tr key={s.pos}>
                <td>{s.pos}</td>
                <td>{s.team}</td>
                <td>{s.gp}</td>
                <td>{s.w}</td>
                <td>{s.d}</td>
                <td>{s.l}</td>
                <td>{s.pts}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}