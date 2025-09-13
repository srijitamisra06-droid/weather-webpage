const inputbox = document.querySelector('.inputbox');
const searchbtn = document.querySelector('.searchbtn');
const weatherimage = document.querySelector('.weatherimage');
const tempareture = document.querySelector('.tempareture');
const description = document.querySelector('.description');
const humidity = document.getElementById('humidity');
const windspeed = document.getElementById('windspeed');
async function checkweather(city){
    const apikey ="d5e97998a65ad35d0b1e36a5544cb28e";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`;
    const weatherdata = await fetch(`${url}`).then(response => response.json());
    console.log(weatherdata);

if (weatherdata.cod =='404') {
          weatherimage.src="/images/none.jpeg"; 

        
         tempareture.innerHTML = "Not available";
    description.innerHTML ="Not Found" ;
    humidity.innerHTML ="Not found" ;
    windspeed.innerHTML="Not Found";}










    tempareture.innerHTML = `${ Math.round(weatherdata.main.temp-273.15)}°C`;
    description.innerHTML = `${weatherdata.weather[0].description}`;
    humidity.innerHTML = `${weatherdata.main.humidity}%`;
    windspeed.innerHTML=`${weatherdata.wind.speed}Km/h`;

    
    if (weatherdata.weather[0].main=='Rain'){
        weatherimage.src="/images/rain.jpeg";
    }
      else if(weatherdata.weather[0].main=='Clear'){
        weatherimage.src="/images/clear.jpeg";
}
 else if(weatherdata.weather[0].main=='Snow'){weatherimage.src="/images/snow.jpeg";
    }
     else if(weatherdata.weather[0].main=='Clouds'){weatherimage.src="/images/clouds.jpeg";
    }
        else if(weatherdata.weather[0].main=='Haze'){weatherimage.src="/images/mist.jpeg";
        }
        
 
}

searchbtn.addEventListener('click',() =>{
    checkweather(inputbox.value);
})
