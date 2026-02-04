const newsList = [
{
id:101,
title:"Software Industry Powered by AI",
desc:"Artificial Intelligence is changing how software is built.",
img:"https://images.unsplash.com/photo-1677442136019-21780ecad995",
tag:"AI",
content:`
<p>Artificial Intelligence plays a major role in modern software development.</p>
<p>AI tools help developers write and test code faster.</p>
<p>Chatbots and recommendation systems improve user experience.</p>
<p>AI skills are highly demanded in the IT industry.</p>
`
},
{
id:102,
title:"Cloud Technology and Its Impact",
desc:"Cloud computing makes systems scalable and flexible.",
img:"https://images.unsplash.com/photo-1558494949-ef010cbdcc31",
tag:"Cloud",
content:`
<p>Cloud computing allows online storage and services.</p>
<p>It reduces infrastructure cost and improves scalability.</p>
<p>AWS and Azure are popular cloud platforms.</p>
<p>Cloud skills open many job opportunities.</p>
`
},
{
id:103,
title:"Rising Need for Cybersecurity",
desc:"Digital growth increases security challenges.",
img:"https://images.unsplash.com/photo-1614064641938-3bbee52942c7",
tag:"Security",
content:`
<p>Cybersecurity protects systems from digital attacks.</p>
<p>Threats like phishing and ransomware are increasing.</p>
<p>Security tools protect sensitive information.</p>
<p>This field has strong global demand.</p>
`
},
{
id:104,
title:"Efficient Data Management",
desc:"Handling data properly improves system performance.",
img:"https://images.unsplash.com/photo-1551288049-bebda4e38f71",
tag:"Data",
content:`
<p>Data management focuses on storage and processing.</p>
<p>Accurate data improves decision making.</p>
<p>Security and backups protect valuable data.</p>
<p>It is essential in analytics and IT systems.</p>
`
}
];

const wrapper = document.getElementById("newsWrapper");
const modal = document.getElementById("modal");

function loadNews(list){
    wrapper.innerHTML="";
    list.forEach(item=>{
        wrapper.innerHTML += `
        <div class="card">
            <img src="${item.img}">
            <div class="card-body">
                <h3>${item.title}</h3>
                <p>${item.desc}</p>
                <button onclick="openModal(${item.id})">View Details</button>
            </div>
        </div>`;
    });
}

loadNews(newsList);

function openModal(id){
    const data = newsList.find(n => n.id === id);
    modal.style.display = "block";
    document.getElementById("modalTitle").innerText = data.title;
    document.getElementById("modalImg").src = data.img;
    document.getElementById("modalText").innerHTML = data.content;
}

function closeModal(){
    modal.style.display = "none";
}

document.getElementById("searchBox").addEventListener("input", function(){
    const key = this.value.toLowerCase();
    const result = newsList.filter(n =>
        n.title.toLowerCase().includes(key) ||
        n.tag.toLowerCase().includes(key)
    );
    loadNews(result);
});
