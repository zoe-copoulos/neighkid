import axios from 'axios';

const createHorseSlice = (set, get) => ({
  horses: [],

  // fetch horses
  fetchHorses: async () => {
    try {
      const response = await axios.get('/api/horse.router'); 
      set({ horses: response.data }); 
    } catch (error) {
      console.error('Error fetching horses:', error);
    }
  },

  // add a new horse
  addHorse: async (newHorse) => {
    try {
      await axios.post('/api/horse.router', newHorse); 
      get().fetchHorses(); // refresh list
    } catch (error) {
      console.error('Error adding horse:', error);
    }
  }
});

export default createHorseSlice;
