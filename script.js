const teamMembers = [
  {
    name: "Marco Bianchi",
    role: "Designer",
    email: "marcobianchi@team.com",
    img: "images/male1.png"
  },
  {
    name: "Laura Rossi",
    role: "Front-end Developer",
    email: "laurarossi@team.com",
    img: "images/female1.png"
  },
  {
    name: "Giorgio Verdi",
    role: "Back-end Developer",
    email: "giorgioverdi@team.com",
    img: "images/male2.png"
  },
  {
    name: "Marta Ipsum",
    role: "SEO Specialist",
    email: "martarossi@team.com",
    img: "images/female2.png"
  },
  {
    name: "Roberto Lorem",
    role: "SEO Specialist",
    email: "robertolorem@team.com",
    img: "images/male3.png"
  },
  {
    name: "Daniela Amet",
    role: "Analyst",
    email: "danielaamet@team.com",
    img: "images/female3.png"
  }
];

const TeamRowEl = document.getElementById('team-row')

for (let i = 0; i < teamMembers.length; i++) {
  const teamMember = teamMembers[i]
  console.log(teamMember);
  const { name, role, email, img } = teamMember
  console.log(name, role, email, img);
  const card = `
   <div class="col-xl-4 col-md-6">
                <div class="card bg-black text-white border-0 h-100">
                    <div class="row g-0 h-100">
                        <div class="col-4">
                            <img src="${img}" class="img-fluid h-100 object-fit-cover" alt="${name}">
                        </div>
                        <div class="col-8 d-flex align-items-center">
                            <div class="card-body">
                                <h5 class="fw-bold text-uppercase mb-1" style="font-size: 0.9rem;">${name}</h5>
                                <p class="card-text mb-1 small">${role}</p>
                                <a href="mailto:${email}" class="text-info text-decoration-none small">${email}</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
`

  TeamRowEl.innerHTML += card
}

console.log(TeamRowEl.innerHTML);