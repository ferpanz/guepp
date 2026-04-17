import React from "react";

const BtnEscuelas = () => {
  const escuelas = [
    { name: "C.E.R.I.", url: "https://gobcba-my.sharepoint.com/:f:/r/personal/inspeccionsecorientada_region3b-5b_me_cba_gov_ar/Documents/0%20-%20IPEM%20Regi%C3%B3n3B-5B/CERI%20Las%20Bajadas?csf=1&web=1&e=R1MdOQ" },
    { name: "IPEM 37", url: "https://gobcba-my.sharepoint.com/:f:/r/personal/inspeccionsecorientada_region3b-5b_me_cba_gov_ar/Documents/0%20-%20IPEM%20Regi%C3%B3n3B-5B/IPEM%2037%20%27Hilario%20Ascasubi%27?csf=1&web=1&e=GmO8bH" },
    { name: "IPEM 72", url: "https://gobcba-my.sharepoint.com/:f:/r/personal/inspeccionsecorientada_region3b-5b_me_cba_gov_ar/Documents/0%20-%20IPEM%20Regi%C3%B3n3B-5B/IPEM%2072%20JUVENTUD%20UNIDA?csf=1&web=1&e=WEGA6a" },
    { name: "IPEM 116", url: "https://gobcba-my.sharepoint.com/:f:/r/personal/inspeccionsecorientada_region3b-5b_me_cba_gov_ar/Documents/0%20-%20IPEM%20Regi%C3%B3n3B-5B/IPEM%20116%20%C2%B4Manuel%20Belgrano%C2%B4?csf=1&web=1&e=ALP2yW" },
    { name: "IPEM 252", url: "https://gobcba-my.sharepoint.com/:f:/r/personal/inspeccionsecorientada_region3b-5b_me_cba_gov_ar/Documents/0%20-%20IPEM%20Regi%C3%B3n3B-5B/IPEM%20252%20%27Aurelia%20de%20Villarreal%27?csf=1&web=1&e=KyhMjI" },
    { name: "IPEM 288", url: "https://gobcba-my.sharepoint.com/:f:/g/personal/inspeccionsecorientada_region3b-5b_me_cba_gov_ar/IgDNJDLtslvCQ7n2h4RuKeoJAcgjdhnb0moxdTHKhCd0tuY?e=6C2U7M" },
    { name: "IPEM 289", url: "https://gobcba-my.sharepoint.com/:f:/r/personal/inspeccionsecorientada_region3b-5b_me_cba_gov_ar/Documents/0%20-%20IPEM%20Regi%C3%B3n3B-5B/IPEM%20289%20Dr%20RAMON%20PICCO?csf=1&web=1&e=Ba8tNq" },
    { name: "IPEM 299", url: "https://gobcba-my.sharepoint.com/:f:/r/personal/inspeccionsecorientada_region3b-5b_me_cba_gov_ar/Documents/0%20-%20IPEM%20Regi%C3%B3n3B-5B/IPEM%20299%20%27Spirid%C3%B3n%20Naumchik%27?csf=1&web=1&e=5JhXBH" },
    { name: "IPEM 304", url: "https://gobcba-my.sharepoint.com/:f:/r/personal/inspeccionsecorientada_region3b-5b_me_cba_gov_ar/Documents/0%20-%20IPEM%20Regi%C3%B3n3B-5B/IPEM%20304%20%27Juan%20Carlos%20Ferrero%27?csf=1&web=1&e=BgD9Yh" },
    { name: "IPEM 394", url: "https://gobcba-my.sharepoint.com/:f:/r/personal/inspeccionsecorientada_region3b-5b_me_cba_gov_ar/Documents/0%20-%20IPEM%20Regi%C3%B3n3B-5B/IPEM%20394%20%27Juana%20Manso%27?csf=1&web=1&e=dBe0PQ" },
    { name: "IPEM 439", url: "https://gobcba-my.sharepoint.com/:f:/r/personal/inspeccionsecorientada_region3b-5b_me_cba_gov_ar/Documents/0%20-%20IPEM%20Regi%C3%B3n3B-5B/IPEM%20439%20Isidro%20Sanchez%20AMBOY?csf=1&web=1&e=b8ao5I" },
  ];

  return (
    <div className="container">
      <div className="row">
        {escuelas.map((escuela, index) => (
          <div key={index} className="col-6 col-md-3 mb-3">
            <a
              href={escuela.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary w-100 d-flex align-items-center justify-content-center btn-cuadrado"
            >
              {escuela.name}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BtnEscuelas;