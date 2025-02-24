import { useEffect } from 'react';
import useStore from '../../zustand/store';


const BlanketRecommendation = () => {
  const recommendation = useStore((store) => store.recommendation);
  const fetchRecommendation = useStore((store) => store.fetchRecommendation);
  const loading = useStore((store) => store.loading);
  const error = useStore((store) => store.error);
  const weatherData = useStore((store) => store.weatherData);
  const selectedHorseId = useStore((store) => store.selectedHorseId);

  useEffect(() => {
    if (weatherData?.temperature && selectedHorseId) {
      fetchRecommendation();
    }
  }, [weatherData, selectedHorseId]);

  if (loading) {
    return <p>Loading recommendation...</p>;
  }

  if (error) {
    return <p style={{ color: 'red' }}>Error: {error}</p>;
  }

  return (
    <div className="p-6">
      <h1>Blanket Recommendation</h1>
      <p>Recommended blanket: {recommendation}</p>
    </div>
  );
};

export default BlanketRecommendation;
