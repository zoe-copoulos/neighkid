import axios from 'axios';

const createHorseSlice = (set, get) => ({
  horses: [],
  fetchHorses: async () => {
    try {
      const response = await axios.get('/api/horse');
      console.log("Fetched horses:", response.data);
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
  zip: '',
  setZip: (newZip) => {
    set({ zip: newZip });
  },
 
  selectedHorseId: 0,
  setSelectedHorseId: (id) => {
    set({ selectedHorseId: Number(id) });
  },
  recommendation: '',
  temperature: null,
  fetchRecommendation: async () => {
    const { zip , selectedHorseId  } = get();

    try {
      const response = await axios.get(
        `/api/blanket-recommendation?zip=${zip}&horseId=${selectedHorseId}`
      );
      set({ recommendation: response.data.recommendation , temperature: response.data.temperature });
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
    pic: '',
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
  setPic: (newPic) => set((state)=>({
    horseDetails: {...state.horseDetails, pic: newPic },
  }))
});

export default createHorseSlice;
