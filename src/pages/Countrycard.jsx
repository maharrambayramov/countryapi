import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Card, Input, Spin, Alert } from 'antd'
import { useNavigate } from 'react-router-dom'

const { Search } = Input

const Countrycard = () => {
    const navigate = useNavigate()
    const [data, setData] = useState([])
    const [value, setValue] = useState("")
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    // The old restcountries.com v3.1 API was shut down, so the data now ships
    // with the app in public/countries.json
    useEffect(() => {
        const getData = async () => {
            try {
                const res = await axios.get(`${process.env.PUBLIC_URL}/countries.json`)
                const sorted = [...res.data].sort((a, b) => a.name.common.localeCompare(b.name.common))
                setData(sorted)
            } catch (err) {
                setError("Could not load countries. Please try again later.")
            } finally {
                setLoading(false)
            }
        }
        getData()
    }, [])

    const filteredCountries = data.filter((country) =>
        country.name.common.toLowerCase().includes(value.toLowerCase())
    )

    if (loading) return <div className='center'><Spin size="large" /></div>
    if (error) return <Alert type="error" message={error} style={{ margin: 20 }} />

    return (
        <div className='page'>
            <h1 className='title'>Country Explorer</h1>
            <Search
                className='input'
                placeholder="Search for a country..."
                allowClear
                size="large"
                onChange={(e) => setValue(e.target.value)}
            />
            <p className='count'>{filteredCountries.length} countries</p>
            <div className='search'>
                {filteredCountries.map(c => (
                    <Card
                        key={c.cca3}
                        hoverable
                        cover={<img alt={`Flag of ${c.name.common}`} src={c.flags.png} className='flag' loading="lazy" />}
                        title={c.name.common}
                        bordered={false}
                        className='country-card'
                        onClick={() => navigate(`/country/${c.cca3}`)}
                    >
                        <p>Population: {c.population ? c.population.toLocaleString() : "—"}</p>
                        <p>Region: {c.region}</p>
                        <p>Capital: {c.capital.join(", ") || "—"}</p>
                    </Card>
                ))}
            </div>
        </div>
    )
}

export default Countrycard
