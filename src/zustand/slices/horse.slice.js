import axios from 'axios';

const createHorseSlice = (set, get) => ({
  horses: [],
  fetchHorses: async () => {
    try {
      const response = await axios.get('/api/horse');
      set({ horses: response.data });
    } catch (error) {
      console.error('Error fetching horses:', error);
    }
  },
  addHorse: async (newHorse) => {
    try {
      await axios.post('/api/horse', newHorse);
      get().fetchHorses(); // refresh list
    } catch (error) {
      console.error('Error adding horse:', error);
    }
  },
  // temperature: '',
  // setTemperature: (newTemperature) => {
  //   set({ temperature: newTemperature });
  // },
  //once again terrified to forget an earlier rabbit hole if I am barking up the wrong tree with not needing these
  selectedHorseId: 0,
  setSelectedHorseId: (id) => {
    set({ selectedHorseId: Number(id) });
  },
  recommendation: '',
  fetchRecommendation: async () => {
    const { weatherData , selectedHorseId } = get();

    try {
      const response = await axios.get(
        `/api/blanket-recommendation?temp=${weatherData.temperature}&horseId=${selectedHorseId}`
      );
      set({ recommendation: response.data.recommendation });
    } catch (error) {
      console.error('Error fetching recommendation:', error);
      // 🖕
    }
  },
  fetchHorseDetails: async (horseId) => {
    try {
      const response = await axios.get(`/api/horse/${horseId}`);
      set({ horseDetails: response.data });
    } catch (error) {}
  },
  horseDetails: {
    id: 0,
    owner: '',
    clipped_status: 0,
    horse_name: '',
  },
  setHorseDetails: (horse) => {
    set({ horseDetails: horse });
  },
  setOwner: (newOwner) => {
    set((state) => ({
      horseDetails: { ...state.horseDetails, owner: newOwner },
    }));
  },
  setHorseName: (newHorseName) => {
    set((state) => ({
      horseDetails: { ...state.horseDetails, horse_name: newHorseName },
    }));
  },
  setClippedStatus: (newClippedStatus) => {
    set((state) => ({
      horseDetails: {
        ...state.horseDetails,
        clipped_status: newClippedStatus ? 1 : 0,
      },
    }));
  },
  deleteHorse: async (horseId) => {
    try {
      await axios.delete(`/api/horse/${horseId}`);
      get().fetchHorses(); // refresh horses after deletion
    } catch (error) {
      console.error('Error deleting horse:', error);
    }
  },
});

export default createHorseSlice;
