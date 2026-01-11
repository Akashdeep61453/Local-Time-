const clock = document.getElementById("clock")
// const clock = document.querySelector('#clock')
const showTime = document.getElementById("showtime")

// let date = new Date()
// console.log(date.toLocaleTimeString())


// setInterval(function(){
//     let date = new Date ()
//     // console.log(date.toLocaleTimeString());

//     clock.innerHTML = date.toLocaleTimeString();

// }, 1000)


function showCurrentTime(){
    let date = new Date()
    clock.innerHTML = date.toLocaleTimeString();    
}

showTime.addEventListener("click",showCurrentTime);