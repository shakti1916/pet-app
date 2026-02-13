import * as yup from 'yup';

export const petSchema = yup.object().shape({
  name: yup.string().required('Pet name is required'),
  breed: yup.string().required('Breed is required'),
  age: yup
    .number()
    .typeError('Age must be a number')
    .required('Age is required'),
  price: yup
    .number()
    .typeError('Price must be a number')
    .required('Price is required'),
});