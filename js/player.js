const tracks = [

{
    title:"Love You From A Distance",
    side:"SIDE A",
    file:"assests/distance.mpeg"
},

{
    title:"Good Enough",
    side:"SIDE B",
    file:"assests/enough.mpeg"
}

];

const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

const trackTitle =
document.getElementById("trackTitle");

const side =
document.getElementById("side");

const progress =
document.getElementById("progress");

const currentTime =
document.getElementById("currentTime");

const duration =
document.getElementById("duration");

const trackCards =
document.querySelectorAll(".track");

let currentTrack = 0;

function loadTrack(index){

    currentTrack = index;

    audio.src =
    tracks[index].file;

    trackTitle.textContent =
    tracks[index].title;

    side.textContent =
    tracks[index].side;

    trackCards.forEach(card =>
    card.classList.remove("active"));

    trackCards[index]
    .classList.add("active");
}

loadTrack(0);

playBtn.addEventListener("click",()=>{

    if(audio.paused){

        audio.play();
        playBtn.innerHTML = "⏸";

    }else{

        audio.pause();
        playBtn.innerHTML = "▶";

    }

});

nextBtn.addEventListener("click",()=>{

    let next =
    (currentTrack + 1)
    % tracks.length;

    loadTrack(next);

    audio.play();

    playBtn.innerHTML = "⏸";

});

prevBtn.addEventListener("click",()=>{

    let prev =
    (currentTrack - 1 + tracks.length)
    % tracks.length;

    loadTrack(prev);

    audio.play();

    playBtn.innerHTML = "⏸";

});

audio.addEventListener("timeupdate",()=>{

    progress.value =
    (audio.currentTime /
    audio.duration) * 100 || 0;

    currentTime.textContent =
    format(audio.currentTime);

    duration.textContent =
    format(audio.duration);

});

progress.addEventListener("input",()=>{

    audio.currentTime =
    (progress.value / 100)
    * audio.duration;

});

trackCards.forEach(card=>{

    card.addEventListener("click",()=>{

        loadTrack(
        Number(card.dataset.index));

        audio.play();

        playBtn.innerHTML = "⏸";

    });

});

function format(time){

    if(isNaN(time)) return "0:00";

    let mins =
    Math.floor(time/60);

    let secs =
    Math.floor(time%60);

    if(secs < 10)
    secs = "0"+secs;

    return `${mins}:${secs}`;
}