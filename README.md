

@react-navigation/native
 @react-navigation/bottom-tabs

Used for navigation and implementing bottom tab navigation.

Reason:
Provides a smooth and widely adopted navigation solution in React Native applications. Bottom tabs help organize the app into clear sections:

Pets

Add Pet

My Pets

Cart

 zustand

Used for global state management.

Reason:
Zustand is lightweight, simple, and scalable. It avoids boilerplate compared to Redux and is ideal for managing:

Pet data (usePetStore)

Cart data (useCartStore)

It ensures clean separation of concerns and predictable state updates.

 react-hook-form

Used for managing form state.

Reason:
Provides performant and optimized form handling with minimal re-renders. Makes form validation and submission easier to manage.

 yup
 @hookform/resolvers

Used for schema-based form validation.

Reason:
Yup allows defining validation rules in a structured schema format.
The resolver connects Yup with react-hook-form to automatically validate:

Required fields

Correct data types

Custom validation messages

 react-native-image-picker

Used to upload images from camera or gallery.

Reason:
Provides native-level access to:

Camera

Image gallery

It allows previewing the selected image before submission.

 axios

Used for making API requests.

Reason:
Simplifies HTTP requests (GET & POST).
Provides better error handling and cleaner syntax compared to fetch.


The endpoint:

https://reqres.in/api/users

was originally used to simulate submitting pet details via a POST request.

However, during development, the API occasionally returned errors due to Cloudflare protection and request blocking, especially when testing from Postman or automated tools.

To ensure smooth demonstration of:

POST request handling

Loading state management

Success and error handling

Integration without backend dependency

A dummy/mock API service was used instead.