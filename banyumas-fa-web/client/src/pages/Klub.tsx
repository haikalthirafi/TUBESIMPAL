import React, { useState } from "react";

export default function Klub(){
  const [tab,setTab] = useState("sejarah");
  return (
    <section className="content">
      <div className="tab-list">
        <button className={tab==="sejarah" ? "tab active":"tab"} onClick={()=>setTab("sejarah")}>Sejarah klub</button>
        <button className={tab==="manajemen" ? "tab active":"tab"} onClick={()=>setTab("manajemen")}>Manajemen</button>
      </div>

      <div className="tab-content">
        {tab==="sejarah" && (
          <>
            <h2 className="page-title">Sejarah klub</h2>
            <div>
              <img src="https://upload.wikimedia.org/wikipedia/id/d/d8/Persibas_Banyumas_2010.png" alt="Sejarah Klub" className="club-history-image"/>
            </div>
            <p>(Persatuan Sepakbola Indonesia Banyumas) atau (Persibas Banyumas) adalah klub sepak bola Indonesia yang bermarkas di Stadion Satria, Kota Purwokerto, Kabupaten Banyumas, Jawa Tengah. Saat ini Persibas Banyumas bermain di Liga 4 Zona Jawa Tengah
              Persibas Banyumas sebenarnya sudah berdiri sejak tahun 1950 dengan nama ISB (Ikatan Sepakbola Banyumas) Tahun 1986 akhirnya berganti nama jadi Persibas Banyumas.</p>
          </>
        )}
        {tab==="manajemen" && (
          <>
            <h2 className="page-title">Manajemen Persibas</h2>
            <div className="managers">
              <div className="manager-card">
                <img src="/images/management/kepala.jpg" alt="Ketua"/>
                <div className="manager-name">Sadewo Tri Lastiono</div>
                <div className="manager-role">Ketua</div>
              </div>
              <div className="manager-card">
                <img src="/images/management/manager.jpg" alt="Manager"/>
                <div className="manager-name">Dico M. Ganinduto</div>
                <div className="manager-role">Manager</div>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}