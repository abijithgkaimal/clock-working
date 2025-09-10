gettime()

function gettime(){
    const time = new Date()
    console.log(time);

    const hr = time.getHours()
    console.log(hr);

    const min =time.getMinutes()
    console.log(min);

    const sec = time.getSeconds()
    console.log(sec);

    result.innerHTML = `${hr} : ${min} : ${sec}`

    setTimeout(() => {
        gettime()
    },1000);
    
    
    
    
}