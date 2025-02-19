import { useEffect } from 'react';
import useStore from '../../zustand/store';


const BlanketRecommendation = () => {
const recommendation = useStore((store) => store.recommendation);
const fetchRecommendation = useStore((store)=> store.fetchRecommendation);

useEffect(() => {
  fetchRecommendation();
}, []);

 return (
   <div className="p-6">
     <h1>Blanket Recommendation</h1>
     <p>Recommended blanket: {recommendation}</p>
   </div>
 );
};


export default BlanketRecommendation;



