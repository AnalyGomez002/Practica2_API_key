const api_key = "96460748b792c2dc57dc475ab02ebd73";
const city = "Monterrey";
const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}&units=metric`;

async function obtenerTemperatura() {
    try {
        const respuesta = await fetch(url);
        const datos = await respuesta.json();
    
        if (datos.main && datos.main.temp) {
            document.getElementById("temp").innerHTML = 
            datos.main.temp + " °C";
    }
    else {
        document.getElementById("temp").innerHTML = 
        "No se pudo obtener la temperatura";
    }  
    } catch (error) {
        console.error("Error al obtener la temperatura: ", error);
        document.getElementById("temp").innerHTML = 
        "Error al obtener la temperatuara";
    }
    }
 obtenerTemperatura();
 setInterval(obtenerTemperatura, 60000);
