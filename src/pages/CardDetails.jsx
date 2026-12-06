import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Spin } from 'antd'

const CardDetails = () => {
    const { code } = useParams()
    const [country, setCountry] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const getCountry = async () => {
            try {
                const result = await axios.get(`${process.env.PUBLIC_URL}/countries.json`)
                setCountry(result.data.find((c) => c.cca3 === code) || null)
            } finally {
                setLoading(false)
            }
        }
        getCountry()
    }, [code])

    if (loading) return <div className='center'><Spin size="large" /></div>

    return (
        <div className='page'>
            <Link to="/" className='back'>← Back</Link>
            {!country ? (
                <p>Country not found.</p>
            ) : (
                <div className='card'>
                    <div className='image'>
                        <img src={country.flags.png} alt={`Flag of ${country.name.common}`} />
                    </div>
                    <div className='info'>
                        <h1>{country.name.common}</h1>
                        <p><b>Official name:</b> {country.name.official}</p>
                        <p><b>Population:</b> {country.population ? country.population.toLocaleString() : "—"}</p>
                        <p><b>Region:</b> {country.region}</p>
                        <p><b>Sub Region:</b> {country.subregion || "—"}</p>
                        <p><b>Capital:</b> {country.capital.join(", ") || "—"}</p>
                        <p><b>Languages:</b> {country.languages.join(", ") || "—"}</p>
                        <p><b>Currencies:</b> {country.currencies.join(", ") || "—"}</p>
                        <p><b>Top Level Domain:</b> {country.tld.join(", ") || "—"}</p>
                    </div>
                </div>
            )}
        </div>
    )
}

export default CardDetails
