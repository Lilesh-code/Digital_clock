 const clock = document.getElementById('clock')
//  document.querySelector('#clock')


setInterval(function(){
    let date = new Date()
// console.log(Date.toLocaleTimestring());
clock.innerHTML =date.toLocaleTimeString()

},1000)