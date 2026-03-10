import { useEffect, useState } from "react";
import SearchBar from "./components/SearchBar";
import CountryList from "./components/CountryList";

function App() {

  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [query, setQuery] = useState("")

  //fetch countries
  useEffect(()=>{

    const fetchCountries = async () => {

      try{
        setLoading(true)

        const res = await fetch(
          "https://restcountries.com/v3.1/all?fields=name,capital,population,region,flags"
        )

        if(!res.ok){
          throw new Error("Failed to fetch countries")
        }

        const data = await res.json()
        setCountries(data)

      }
      catch(err){
        setError(err.message)
      }
      finally{
        setLoading(false)
      }

    }

    fetchCountries()

  },[])


  //filter countries
  const filteredCountries = countries.filter((country)=>
    country.name.common.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="app">

      <h1> Country Explorer</h1>

      <SearchBar onSearch={setQuery}/>

      {loading && <p>Loading countries...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && (
        <CountryList countries={filteredCountries}/>
      )}

    </div>
  )
}

export default App