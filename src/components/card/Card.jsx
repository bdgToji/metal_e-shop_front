import React from "react";
import './Card.css';
import api from '../../api/axiosConfig'
import {useState, useEffect} from 'react';

function Card ({patch}) {
    const imageUrl = `http://localhost:8080/api/images/image/download/${patch.images?.[0]?.id}`;

    return (
        <div className="card-slot">
            <img src={imageUrl} className="card-image"/>
            <div className="card-body">
                <h3 className="white-font">{patch.name}</h3>
                <p className="white-font">{patch.type}</p>
                <h4 className="white-font">{patch.price} MKD</h4>
            </div>
        </div>
    )
}

export default Card;