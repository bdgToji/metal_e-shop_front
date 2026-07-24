import React, { useState } from "react";
import Card from '../card/Card';
import SearchBar from "../searchbar/Searchbar";
import {SearchResultsList} from '../searchResultsList/SearchResultsList.js';
import '../card/Card.css'
import '../navBar/Navbar';

const Home = ({patches = []}) => {
    const [results, setResults] = useState([]);

    return (
        <div className="main-page">
        <div>
        <SearchBar setResults={setResults}/>
        <SearchResultsList results={results}/>
        </div>
        <div className="container">
            {Array.isArray(patches) && patches.map((patch) => (
                <Card key={patch.id} patch={patch} />
            ))}
        </div>
        </div>
    )
}

export default Home;