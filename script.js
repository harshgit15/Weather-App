const myForm = document.querySelector("#my-form");
console.log(myForm);

const btn = document.querySelector("#submit");
console.log(btn);


 


 btn.addEventListener("click", async (e) => {
   e.preventDefault();

   try {
     const city = document.querySelector("#input").value.trim();
     console.log(city);

     if(city === ""){
        throw new Error("Enter city name...");
     }

     const response = await fetch(
       `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=8fab2c65f762b05e64fd453c34c61f90&units=metric`,
     );

     if (!response.ok) {
       throw new Error("City not found");
     }

     const result = await response.json();
     console.log(result);

     // icon
     const iconCode = result.weather[0].icon;
     const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
     document.querySelector("#icon").src = iconUrl;

     // degree
     document.querySelector("h1").textContent = `${result.main.temp}°C`;

     // city
     document.querySelector("h2").textContent = result.name;

     // humidity
     document.querySelector("#humidity").textContent =
       `${result.main.humidity}% Humidity`;

     // wind
     document.querySelector("#wind").textContent =
       `${result.wind.speed} km/h wind speed`;
   } catch (error) {
     alert("No city found or API error");
     console.error(error);
   }

 });
