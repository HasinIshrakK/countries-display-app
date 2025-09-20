import React, { use } from 'react';
import Country from '../Country/country';
import './Countries.css'

const Countries = ({ countriesPromise }) => {

    const countriesData = use(countriesPromise);
    const countries = countriesData.countries;
    // console.log(countries);

    return (
        <div>
            <h2>
                Flags: {countries.length}
            </h2>
            <div className='container'>
                {
                    countries.map(country => <Country country={country}></Country>)
                }
            </div>
        </div>
    );
};

export default Countries;