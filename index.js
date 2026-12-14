import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import advancedFormat from 'dayjs/plugin/advancedFormat';

dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.extend(advancedFormat);

const location = document.getElementById("location");
const change_tz = document.getElementById("change_tz");

const clock = document.getElementById("time");
const date = document.getElementById("date");

const ddcontent = document.getElementById("ddcontent");
const userTimeZone = document.getElementById("user");

let currentHidden = userTimeZone;

dayjs.tz.setDefault(dayjs.tz.guess());
date.innerText = dayjs().format("D MMM, YYYY");
location.innerText = userTimeZone.innerHTML = dayjs.tz.guess();


// Close Modal if click outside it
document.addEventListener('click', (e) => {
    if (!ddcontent.classList.contains("hidden") && !ddcontent.contains(e.target) && e.target !== change_tz){
        ddcontent.classList.toggle("hidden");
    }
})

ddcontent.addEventListener("click", (event)=>{
    const button = event.target.closest('.action');
    if (!button) return;

    location.innerText = button.innerText;
    dayjs.tz.setDefault(button.innerHTML);
    button.style.display = "none";
    currentHidden.style.display = "block";
    currentHidden = button;

    ddcontent.classList.toggle("hidden");
});

// Open Modal
change_tz.addEventListener("click", (e) =>{
    e.stopPropagation();
    ddcontent.classList.toggle("hidden");
});


function UpdateTime(){
    clock.textContent = dayjs().tz().format("HH:mm:ss");
    if (clock.textContent == "00:00:00"){
        date.innerText = dayjs().format("D MMM, YYYY");
    }
}

setInterval(UpdateTime, 1000);