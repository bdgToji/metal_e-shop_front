import React, {useState, useEffect} from 'react';
import './Searchbar.css';
import api from '../../api/axiosConfig'
//import {FaSearch} from 'react-icons/fa';

export default function SearchBar  ({setResults}) {
    const [input, setInput] = useState("");
    //const [results, setResults] = useState([]);

    useEffect(() => {
        if (!input.trim()) {
          setResults([]);
          return;
        }

        const controller = new AbortController();

        const timer = setTimeout(async () => {
            try{
                const res = await api.get(`/api/bands/by-name?name=${encodeURIComponent(input)}`)
                setResults(res.data.data);
                console.log(res.data.data)
            } catch (err){
                console.log(err);
            }
        }, 300)

        return () =>{
            clearTimeout(timer);
            controller.abort();
        }
        }, [input]);

    return (
        <>
        <div className='search-bar'>
            <input 
                type='text'
                placeholder='Search bands'
                value={input}
                onChange={(e)=>setInput(e.target.value)}
            />
        </div>
        </>
    )
}