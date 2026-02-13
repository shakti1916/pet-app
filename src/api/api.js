import axios from 'axios';

export const submitPet = async (data) => {
    console.log('Submitting pet data:', data);
  return await axios.post('https://dummyjson.com/users/add', data);
};

export const fetchRandomPetImage = async () => {
  return await axios.get('https://dog.ceo/api/breeds/image/random');
};