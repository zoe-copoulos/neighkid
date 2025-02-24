import { useEffect } from 'react';
import useStore from '../../zustand/store';


const BlanketRecommendation = () => {
  const recommendation = useStore((store) => store.recommendation);
  const fetchRecommendation = useStore((store) => store.fetchRecommendation);
  const loading = useStore((store) => store.loading);
  const temperature = useStore((store) => store.temperature);
  const error = useStore((store) => store.error);
  const zip = useStore((store) => store.zip);
  const selectedHorseId = useStore((store) => store.selectedHorseId);

  useEffect(() => {
    if (zip && selectedHorseId) {
      fetchRecommendation();
    }
  }, [zip, selectedHorseId]);

  if (loading) {
    return <p>Loading recommendation...</p>;
  }

  if (error) {
    return <p style={{ color: 'red' }}>Error: {error}</p>;
  }

  return (
    <div className="p-6">
      <h1>Blanket Recommendation</h1>
      <p>Temperature: {Math.round(temperature)}°F</p>
      <p>Recommended blanket: {recommendation}</p>
  
    </div>
  );
};

export default BlanketRecommendation;
