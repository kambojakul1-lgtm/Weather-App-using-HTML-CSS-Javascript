document.addEventListener("DOMContentLoaded",()=>{
    const cityInput=document.getElementById("city-input")
    const getWeatherBtn=document.getElementById("get-weather-btn")
    const weatherInfo=document.getElementById("weather-info")
    const cityName=document.getElementById("city-name")
    const temperatureDisplay=document.getElementById("temperature")
    const descriptionDisplay=document.getElementById("description")
    const errorMessage=document.getElementById("error-message")
    const API_KEY="7fd082d643ca7b71482ed02ac1f2f806"//env variable
    getWeatherBtn.addEventListener("click",async ()=>{
        const city = cityInput.value.trim()
        if(!city) return
        //it may thrown an error
        //server/database is always in another continet
        try{
            const weatherData=await fetchWeatherData(city)
            displayWeatherData(weatherData)
        }catch(error){
            showError()
        }
    })
    async function fetchWeatherData(city){
        //gets the Data
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
        const response=await fetch(url)
        if(!response.ok){
            throw new Error("City not found")
        }
        const data=await response.json()
        return data
    }
    function displayWeatherData(weatherData){
        //Display
        const{name,main,weather}=weatherData
        cityName.textContent=name
        temperatureDisplay.textContent=`Temperature:${main.temp}`
        descriptionDisplay.textContent=`Weather:${weather[0].description}`
        //unlock the display
        weatherInfo.classList.remove('hidden')
        errorMessage.classList.add('hidden')
    }
    function showError(){
        weatherInfo.classList.add("hidden")
        errorMessage.classList.remove("hidden")
    }
})