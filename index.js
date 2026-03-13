                                //BÀI TẬP 1
//function
let checkBorrowRequest = (deviceName, quantity, availableStock) => {
  if (quantity > availableStock) {
    console.log(`Yêu cầu từ chối: Không đủ thiết bị ${deviceName} `);
  } else if (quantity <= 0) {
    console.log(`Yêu cầu không hợp lệ `);
    }
    else {
        console.log(`Đã duyệt mượn ${quantity} ${deviceName} `);
    }
};

//gọi function
checkBorrowRequest("Arduino", 5, 2);
checkBorrowRequest("Sensor", -1, 10);
checkBorrowRequest("Rasberry Pi", 2, 5);




                                //BÀI TẬP 2
const workHours = [2, 4, 0, 5, 3, 6, 2];

//1.Tổng số giờ làm việc
let totalWorkHours = 0;
for(let i = 0; i < workHours.length; i++) {
    totalWorkHours += workHours[i];
}
console.log(`Tổng số giờ làm việc trong tuần: ${totalWorkHours} `);

//2. Mở rộng hàm
workHours.forEach((number, index) => {
        if(number>=5) {
        console.log(`Ngày thứ ${index+1} làm việc rất năng suất `);
        }
});



                                //BÀI TẬP 3
const projects = [
{ id: 1, name: "smart home", status: "completed" },
{ id: 2, name: "auto watering", status: "in-progress" },
{ id: 3, name: "weather station", status: "planned" },
{ id: 4, name: "leetcode clone platform", status: "in-progress" },
{ id: 5, name: "excode landing page", status: "completed" },
{ id: 6, name: "custom mechanical keyboard", status: "planned" },
{ id: 7, name: "ai face recognition", status: "in-progress" },
{ id: 8, name: "smart traffic light", status: "completed" },
];

//Viết hoa toàn bộ tên project
let updatedProjects = projects.map(p => 
  p.name.toUpperCase()
);
console.log("Danh sách project viết hoa:", updatedProjects);

//Các dự án đang thực hiện
let projectsInProgress = projects.filter(p =>
    p.status=== "in-progress"
);
console.log("Các dự án đang thực hiện:", projectsInProgress);



                                //BÀI TẬP 4
 const examResults = [
 { skill: "Git/GitHub", score: 8.0 },
 { skill: "HTML/CSS", score: 9.0 },
 { skill: "JavaScript", score: 7.5 },
 { skill: "ReactJS", score: 8.5 },
 { skill: "NodeJS", score: 7.0 },
 { skill: "Docker", score: 6.5 },
 { skill: "Python", score: 8.0 },
 { skill: "Machine Learning", score: 7.5 },
];

//Lọc 3 kỹ năng cần tính
let targetedSkills = ["Git/GitHub", "HTML/CSS", "JavaScript"];
let filteredSkills = examResults.filter(s =>
  targetedSkills.includes(s.skill)
);

//Tính tổng điểm
let totalScore = filteredSkills.reduce((sum, skill) =>
    sum + skill.score,
    0
);

//Tính điểm trung bình của 3 kỹ năng
let averageScore = Math.round((totalScore / filteredSkills.length)*10)/10;
console.log("Điểm trung bình", averageScore);


                                //BÀI TẬP 5
const candidates = [
{ name: "An", skills: ["C++", "Python"], role: "AI" },
{ name: "Bình", skills: ["HTML", "CSS", "JavaScript"], role: "Frontend"
},
{ name: "Châu", skills: ["NodeJS", "MongoDB"], role: "Backend" },
{ name: "Dương", skills: ["Python", "TensorFlow"], role: "AI" },
{ name: "Trung", skills: ["HTML", "CSS", "ReactJS"], role: "Frontend"
},
{ name: "Thảo", skills: ["NodeJS", "Express", "Docker"], role:
"Backend" },
{ name: "Hải", skills: ["Figma", "UI/UX"], role: "Design" },
{ name: "Linh", skills: ["Python", "Pandas", "Scikit-Learn"], role:
"Data Science" }
];

let buildWebTeam = () => {

//lọc ra role "Frontend" / "Backend"
let filteredCandidates = candidates.filter(c =>
  c.role === "Frontend" || c.role === "Backend"
);

//tlấy danh sách tên
let onlyNames = filteredCandidates.map(c =>
  c.name
);

//in lời chào
onlyNames.forEach(name =>
  console.log(`Chào ${name} vào team web!`)
)
}

buildWebTeam()