import './Base.css'
import axios from 'axios'
import { useState } from 'react'
import { Loading } from './Loading'
import { IoAlertCircleSharp  } from "react-icons/io5";
function Base() {

    const [data, setData] = useState(null)
    const [cityName, setCityName] = useState('')
    const [loading, setLoading] = useState(false)
    const [alert, setAlert] = useState(false)
    const [errorMessage, setErrorMessage] = useState('')

    const auth = () => {
        if (!cityName.trim()) {
            setAlert(true)
            setData(null)
            setErrorMessage('Enter a city')
            setLoading(false);
            return false;
        }
        setLoading(true)
        setAlert(false)
        setErrorMessage('')
        return true;
    }
    const getWeather = async () => {
        if (!auth()) {
            return;
        }

        try {
            const response = await axios.get(
                `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=be483c6aa31187da6af11540ae554ae1`
            );
            setData(response.data.main);

        } catch (error) {
            console.error("Error fetching weather:", error);
            setData(null)
            setAlert(true)
            setErrorMessage('City not found')
        } finally {
            setLoading(false)
        }
    };

    return (
        <>
            <div className="container">
                <h1 className='title'>Weather App</h1>
                <input
                    className='input'
                    type="text"
                    value={cityName}
                    placeholder='Enter city name'
                    onChange={(e) => {
                        setCityName(e.target.value)
                        setAlert(false);
                        setErrorMessage('');
                    }}
                />

                <button className='btn' onClick={() => {
                    getWeather();
                }}>Get Weather</button>

                {loading && <div className='load'><Loading /></div>}
                {alert && <div className='alert'> <IoAlertCircleSharp  className='icon' /> {errorMessage}</div>}

                {data ? (
                    <div className='weather'>
                        <div className='weather-data'>
                            <h3 className='temp'>
                                Temperature: {data.temp}°C
                            </h3>
                            <h3 className='hum'>
                                Humidity: {data.humidity}%
                            </h3>
                            <h3 className='pre'>
                                Pressure: {data.pressure} hPa
                            </h3>
                        </div>
                    </div>
                ) : console.log('aaaaaaaaaa')}
            </div>
        </>
    )
}

export default Base
