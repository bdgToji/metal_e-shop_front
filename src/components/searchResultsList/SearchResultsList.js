import React from "react";
import {SearchResult} from '../searchResult/SearchResult'
import './SearchResultsList.css'

export const SearchResultsList = ({results = []}) =>{
    return (
        <div className="results-list">
            {
                results.map((item) => {
                    return <SearchResult result={item}/>
                })
            }
        </div>
    )
}