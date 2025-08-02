
// import React, { useState } from 'react';
// import cloud from "./Clouds.png";
// import rain from "./Rain.png";
// import clear from "./Clear.png";
// import mist from "./mist.png";
// import err from "./error.png";

// const Myapp = () => {
//     const [search, setSearch] = useState("");
//     const [data, setData] = useState(null);
//     const [error, setError] = useState("");

//     const API_KEY = "6d83156e4e40ca97d0c6924b832fe00c";

//     const handleInput = (event) => {
//         setSearch(event.target.value);
//     };

//     const myFun = async () => {
//         if (search.trim() === "") {
//             setError("Please enter a city name");
//             setData(null);
//             return;
//         }

//         try {
//             const response = await fetch(
//                 `https://api.openweathermap.org/data/2.5/weather?q=${"lahore"}&appid=${"6d83156e4e40ca97d0c6924b832fe00c"}&units=metric`
//             );

//             const jsonData = await response.json();
//             if (response.ok) {
//                 setData(jsonData);
//                 setError("");
//             } else {
//                 setError(jsonData.message || "Invalid location");
//                 setData(null);
//             }
//         } catch (err) {
//             setError("Failed to fetch weather data");
//             setData(null);
//         }

//         setSearch(""); // Clear the input
//     };

//     // Function to choose appropriate image
//     const getWeatherImage = () => {
//         if (!data) return err;

//         const main = data.weather[0].main;
//         switch (main) {
//             case "Clouds":
//                 return cloud;
//             case "Rain":
//                 return rain;
//             case "Clear":
//                 return clear;
//             case "Mist":
//             case "Haze":
//             case "Fog":
//                 return mist;
//             default:
//                 return err;
//         }
//     };

//     return (
//         <div className='container'>
//             <div className='inputs'>
//                 <input
//                     type="text"
//                     placeholder='Enter city, country'
//                     value={search}
//                     onChange={handleInput}
//                 />
//                 <button onClick={myFun}>
//                     <i className="fa-solid fa-magnifying-glass"></i>
//                 </button>
//             </div>

//             {/* Display error */}
//             {error && <p className='error'>{error}</p>}

//             {/* Display weather data */}
//             {data && !error && (
//                 <div className='weather-box'>
//                     <img src={getWeatherImage()} alt="weather" />
//                     <h2>{data.name}, {data.sys.country}</h2>
//                     <h3>{data.main.temp}°C</h3>
//                     <p>{data.weather[0].main}</p>
//                 </div>
//             )}
//         </div>
//     );
// };

// export default Myapp;

// import React, { useState } from 'react';
// import cloud from "./Clouds.png";
// import rain from "./Rain.png";
// import clear from "./Clear.png";
// import mist from "./mist.png";
// import err from "./error.png";
// import './App.css';

// const Myapp = () => {
//     const [search, setSearch] = useState("");
//     const [data, setData] = useState(null);
//     const [error, setError] = useState(null);
//     const [initialState, setInitialState] = useState(true);

//     const API_KEY = "6d83156e4e40ca97d0c6924b832fe00c";

//     const myFun = async () => {
//         if (search.trim() === "") {
//             setError("Please Enter Name");
//             setData(null);
//             setInitialState(false);
//             return;
//         }

//         try {
//             const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${search}&appid=${API_KEY}&units=metric`);
//             const jsonData = await response.json();
            
//             if (jsonData.cod === '404') {
//                 setError("Please Enter Valid Name !");
//                 setData(null);
//             } else {
//                 setData(jsonData);
//                 setError(null);
//             }
//             setInitialState(false);
//         } catch (error) {
//             setError("Failed to fetch weather data");
//             setData(null);
//             setInitialState(false);
//         }
        
//         setSearch("");
//     }

//     const handleKeyPress = (e) => {
//         if (e.key === 'Enter') {
//             myFun();
//         }
//     }

//     const getWeatherIcon = (weatherCondition) => {
//         switch (weatherCondition.toLowerCase()) {
//             case 'clouds':
//                 return cloud;
//             case 'rain':
//                 return rain;
//             case 'clear':
//                 return clear;
//             case 'mist':
//             case 'haze':
//             case 'fog':
//                 return mist;
//             default:
//                 return clear;
//         }
//     }

//     return (
//         <div className='container'>
//             <div className='inputs'>
//                 <input 
//                     placeholder='Enter city, Country' 
//                     value={search} 
//                     onChange={(e) => setSearch(e.target.value)}
//                     onKeyPress={handleKeyPress}
//                 />
//                 <button onClick={myFun}>
//                     <i className="fa-solid fa-magnifying-glass"></i>
//                 </button>
//             </div>

//             {initialState && (
//                 <div className="initial-state">
//                     <p>Enter city, Country</p>
//                 </div>
//             )}

//             {error && (
//                 <div className="errorPage">
//                     <img src={err} alt="Error" width="100px" />
//                     <p>{error}</p>
//                 </div>
//             )}

//             {data && (
//                 <div className="weathers">
//                     <img 
//                         src={getWeatherIcon(data.weather[0].main)} 
//                         alt={data.weather[0].main} 
//                         width="190px" 
//                     />
//                     <p>{Math.round(data.main.temp)}°C</p>
//                     <p className="climate">{data.weather[0].description}</p>
//                     <h2>{data.name}, {data.sys.country}</h2>
//                 </div>
//             )}
//         </div>
//     );
// }

// export default Myapp;
// import React, { useState } from "react";
// import cloud from "./Clouds.png";
// import rain from "./Rain.png";
// import clear from "./Clear.png";
// import mist from "./mist.png";
// import err from "./error.png";

// const Myapp = () => {
//   const [search, setSearch] = useState("");
//   const [data, setData] = useState(null);
//   const [error, setError] = useState("");
//   const [showErrorImage, setShowErrorImage] = useState(false);

//   const API_KEY = "6d83156e4e40ca97d0c6924b832fe00c";

//   const handleInput = (event) => {
//     setSearch(event.target.value);
//     setError("");
//     setShowErrorImage(false);
//   };

//   // Function to determine weather icon based on main weather description
//   const getWeatherIcon = (main) => {
//     if (!main) return null;
//     main = main.toLowerCase();
//     if (main.includes("cloud")) return cloud;
//     if (main.includes("rain")) return rain;
//     if (main.includes("clear")) return clear;
//     if (main.includes("mist") || main.includes("fog")) return mist;
//     return clear;
//   };

//   const myFun = async () => {
//     if (search.trim() === "") {
//       setError("Please Enter Name");
//       setShowErrorImage(true);
//       setData(null);
//       return;
//     }

//     try {
//       const response = await fetch(
//         `https://api.openweathermap.org/data/2.5/weather?q=${search}&appid=${API_KEY}&units=metric`
//       );
//       const jsonData = await response.json();
//       if (jsonData.cod === "404") {
//         setError("Please Enter Valid Name !");
//         setShowErrorImage(true);
//         setData(null);
//       } else {
//         setError("");
//         setShowErrorImage(false);
//         setData(jsonData);
//       }
//     } catch {
//       setError("Something went wrong. Please try again later.");
//       setShowErrorImage(true);
//       setData(null);
//     }
//     setSearch("");
//   };

//   return (
//     <div className="container">
//       <div className="inputs">
//         <input
//           placeholder="Enter city, Country"
//           value={search}
//           onChange={handleInput}
//         />
//         <button onClick={myFun}>
//           <i className="fa-solid fa-magnifying-glass"></i>
//         </button>
//       </div>

//       {/* Error message + error image */}
//       {error && (
//         <div className="errorPage">
//           <p>{error}</p>
//           {showErrorImage && <img src={err} alt="Error" />}
//         </div>
//       )}

//       {/* Weather data display */}
//       {data && !error && (
//         <div className="weathers">
//           <h2>
//             {data.name}, {data.sys?.country}
//           </h2>
//           <img src={getWeatherIcon(data.weather[0].main)} alt={data.weather[0].main} />
//           <p>{Math.round(data.main.temp)}°C</p>
//           <p className="climate">{data.weather[0].description}</p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Myapp;

// correct also

import React, { useState } from 'react';
import cloud from "./Clouds.png";
import rain from "./Rain.png";
import clear from "./Clear.png";
import mist from "./mist.png";
import err from "./error.png";
// import './App.css';

const Myapp = () => {
    const [search, setSearch] = useState("");
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);
    const [initialState, setInitialState] = useState(true);

    // API Key for OpenWeatherMap
    const API_KEY = "6d83156e4e40ca97d0c6924b832fe00c";

    const fetchWeather = async (city) => {
        try {
            const response = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?q=${city},pk&appid=${API_KEY}&units=metric`
            );
            const jsonData = await response.json();
            
            if (jsonData.cod === 200) {
                return jsonData;
            } else {
                throw new Error(jsonData.message || "City not found");
            }
        } catch (error) {
            throw error;
        }
    };

    const handleSearch = async () => {
        if (!search.trim()) {
            setError("Please Enter Name");
            setData(null);
            setInitialState(false);
            return;
        }

        try {
            const weatherData = await fetchWeather(search);
            setData(weatherData);
            setError(null);
            setInitialState(false);
        } catch (err) {
            setError("Please Enter Valid Pakistani City Name!");
            setData(null);
            setInitialState(false);
        }
        
        setSearch("");
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const getWeatherIcon = (weatherCondition) => {
        const condition = weatherCondition.toLowerCase();
        if (condition.includes('cloud')) return cloud;
        if (condition.includes('rain')) return rain;
        if (condition.includes('clear')) return clear;
        if (condition.includes('mist') || condition.includes('haze') || condition.includes('fog')) return mist;
        return clear;
    };

    return (
        <div className='container'>
            <div className='inputs'>
                <input 
                    placeholder='Enter Pakistani City (e.g. Lahore)' 
                    value={search} 
                    onChange={(e) => setSearch(e.target.value)}
                    onKeyPress={handleKeyPress}
                />
                {/* <button onClick={handleSearch}>
                    <i className="fa-solid fa-magnifying-glass"></i>
                </button> */}

                <button onClick={handleSearch}>🔍</button>

                {/* <button onClick={handleSearch}>
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="20" 
    height="20" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
</button> */}
            </div>

            {initialState && (
                <div className="initial-state">
                    <p>Enter Pakistani City (e.g. Lahore)</p>
                </div>
            )}

            {error && (
                <div className="errorPage">
                    <img src={err} alt="Error" width="100px" />
                    <p>{error}</p>
                </div>
            )}

            {data && (
                <div className="weathers">
                    <h2>{data.name}, Pakistan</h2>
                    <img 
                        src={getWeatherIcon(data.weather[0].main)} 
                        alt={data.weather[0].main} 
                        width="150px" 
                    />
                    <p className="temp">{Math.round(data.main.temp)}°C</p>
                    <p className="climate">{data.weather[0].description}</p>
                    <div className="details">
                        <p>Humidity: {data.main.humidity}%</p>
                        <p>Wind: {data.wind.speed} km/h</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Myapp;

// import React, { useState } from 'react';
// import cloud from "./Clouds.png";
// import rain from "./Rain.png";
// import clear from "./Clear.png";
// import mist from "./mist.png";
// import err from "./error.png";
// import searchIcon from "./search-icon.png"; // Add a search icon image
// // import './App.css';

// const Myapp = () => {
//     const [search, setSearch] = useState("");
//     const [data, setData] = useState(null);
//     const [error, setError] = useState(null);
//     const [showInitialMessage, setShowInitialMessage] = useState(true);

//     const API_KEY = "6d83156e4e40ca97d0c6924b832fe00c";

//     const fetchWeather = async (city) => {
//         try {
//             const response = await fetch(
//                 `https://api.openweathermap.org/data/2.5/weather?q=${city},pk&appid=${API_KEY}&units=metric`
//             );
//             const jsonData = await response.json();
            
//             if (jsonData.cod === 200) {
//                 return jsonData;
//             } else {
//                 throw new Error(jsonData.message || "City not found");
//             }
//         } catch (error) {
//             throw error;
//         }
//     };

//     const handleSearch = async () => {
//         if (!search.trim()) {
//             setError("Please Enter Name");
//             setData(null);
//             setShowInitialMessage(false);
//             return;
//         }

//         try {
//             const weatherData = await fetchWeather(search);
//             setData(weatherData);
//             setError(null);
//             setShowInitialMessage(false);
//         } catch (err) {
//             setError("Please Enter Valid Pakistani City Name!");
//             setData(null);
//             setShowInitialMessage(false);
//         }
//     };

//     const handleKeyPress = (e) => {
//         if (e.key === 'Enter') {
//             handleSearch();
//         }
//     };

//     const getWeatherIcon = (weatherCondition) => {
//         const condition = weatherCondition.toLowerCase();
//         if (condition.includes('cloud')) return cloud;
//         if (condition.includes('rain')) return rain;
//         if (condition.includes('clear')) return clear;
//         if (condition.includes('mist') || condition.includes('haze') || condition.includes('fog')) return mist;
//         return clear;
//     };

//     return (
//         <div className='container'>
//             <div className='inputs'>
//                 <input 
//                     placeholder='Enter Pakistani City (e.g. Lahore)' 
//                     value={search} 
//                     onChange={(e) => setSearch(e.target.value)}
//                     onKeyPress={handleKeyPress}
//                     onFocus={() => setShowInitialMessage(false)}
//                 />
//                 <button onClick={handleSearch}>
//                     <img src={searchIcon} alt="Search" className="search-icon" />
//                 </button>
//  {/* <button onClick={handleSearch}>🔍</button> */}
                
//             </div>

//             {showInitialMessage && !error && !data && (
//                 <div className="initial-message">
//                     <p>Enter Pakistani City (e.g. Lahore)</p>
//                 </div>
//             )}

//             {error && (
//                 <div className="error-message">
//                     <img src={err} alt="Error" className="error-icon" />
//                     <p>{error}</p>
//                 </div>
//             )}

//             {data && (
//                 <div className="weather-data">
//                     <h2>{data.name}, Pakistan</h2>
//                     <img 
//                         src={getWeatherIcon(data.weather[0].main)} 
//                         alt={data.weather[0].main} 
//                         className="weather-icon"
//                     />
//                     <p className="temperature">{Math.round(data.main.temp)}°C</p>
//                     <p className="weather-description">{data.weather[0].description}</p>
//                     <div className="weather-details">
//                         <p>Humidity: {data.main.humidity}%</p>
//                         <p>Wind: {data.wind.speed} km/h</p>
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// };

// export default Myapp;