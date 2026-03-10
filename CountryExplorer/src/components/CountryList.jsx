import CountryCard from "./CountryCard";

function CountryList({countries}){

    return(

        <div className="country-grid">

            {countries.map((country,index)=>(
                <CountryCard
                    key={index}
                    country={country}
                />
            ))}

        </div>

    )
}

export default CountryList