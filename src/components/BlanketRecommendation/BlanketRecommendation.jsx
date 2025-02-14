import { useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';


const BlanketRecommendation = () => {
 const { state } = useLocation();
 const { temperature, selectedHorse } = state;
 const [recommendation, setRecommendation] = useState('');


 useEffect(() => {
   axios.get(`/api/blanket.recommendation?temp=${temperature}&horse=${selectedHorse}`).then((response) => {
     setRecommendation(response.data.recommendation);
   });
 }, [temperature, selectedHorse]);


 return (
   <div className="p-6">
     <h1>Blanket Recommendation</h1>
     <p>Recommended blanket: {recommendation}</p>
   </div>
 );
};


export default BlanketRecommendation;



