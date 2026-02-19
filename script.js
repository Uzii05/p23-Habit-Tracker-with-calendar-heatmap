let habits = {};
let currentHabit = "";
let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();

/* LOAD */
window.onload = () => {
  const saved = localStorage.getItem("habits");
  if(saved){
    habits = JSON.parse(saved);
  }
};

/* ADD HABIT */
function addHabit(){

  const name = document.getElementById("habitInput").value;

  if(!name) return;

  if(!habits[name]){
    habits[name] = {};
  }

  currentHabit = name;

  document.getElementById("habitName").innerText = name;

  generateCalendar();
}

/* CALENDAR */
function generateCalendar(){

  const calendar = document.getElementById("calendar");
  calendar.innerHTML = "";

  const daysInMonth =
    new Date(currentYear, currentMonth + 1, 0).getDate();

  for(let i = 1; i <= daysInMonth; i++){

    const key =
      `${currentYear}-${currentMonth}-${i}`;

    const div = document.createElement("div");
    div.className = "day";
    div.innerText = i;

    if(habits[currentHabit] &&
       habits[currentHabit][key]){
      div.classList.add("active");
    }

    div.onclick = () => toggleDay(key);

    calendar.appendChild(div);
  }

  updateStats();
}

/* TOGGLE */
function toggleDay(key){

  if(!currentHabit) return;

  if(!habits[currentHabit]){
    habits[currentHabit] = {};
  }

  habits[currentHabit][key] =
    !habits[currentHabit][key];

  localStorage.setItem("habits",
    JSON.stringify(habits));

  generateCalendar();
}

/* STATS */
function updateStats(){

  if(!currentHabit) return;

  const days =
    Object.values(habits[currentHabit]);

  let total = days.filter(v => v).length;

  let streak = 0;

  for(let i = days.length - 1; i >= 0; i--){
    if(days[i]){
      streak++;
    }else{
      break;
    }
  }

  document.getElementById("total").innerText = total;
  document.getElementById("streak").innerText = streak;
}