# Travlr Getaways Full Stack Application

## Project Overview

Travlr Getaways is a full stack travel web application built with the MEAN stack. The application includes a public customer-facing website where users can view travel packages and an Angular administrator single-page application where authorized users can manage trip data.

I built this project throughout CS 465 to better understand how the frontend, backend, API, database, and security pieces work together in one application. The final version uses MongoDB for data storage, Express and Node.js for the backend API, Angular for the administrator SPA, and JSON Web Token authentication for protected administrator actions.

The main tools used in this project were MongoDB, Express.js, Angular, Node.js, Mongoose, Handlebars, Bootstrap, JSON Web Tokens, Passport, and Postman.

## Main Features

The customer-facing side of the application allows public users to view available travel packages. This side uses Express routes, controllers, and Handlebars templates to render pages in the browser.

The administrator side is built as an Angular single-page application. Administrators can log in, view trips, add a new trip, edit an existing trip, and delete trip records. Administrative actions are protected so that only authenticated users can make changes to the database.

The backend has RESTful API endpoints that allow the application to retrieve, create, update, and delete trip data. MongoDB stores the trip records and administrator user records. Mongoose models are used to define the structure of the data and connect the Express API to the database.

## Architecture

In this project, I used different types of frontend development to build both the customer-facing side and the administrator side of the Travlr Getaways application. The customer-facing website uses Express, Handlebars templates, HTML, and JavaScript to render pages for public users. This part of the application works more like a traditional website because the server prepares the page and sends it to the browser. It works well for customers because they mainly need to view trip information.

The administrator side uses Angular as a single-page application. This is different from the Express website because Angular updates the page through components and services instead of loading a new server-rendered page each time. The SPA gives administrators a more interactive experience. They can view trips, add new trips, edit existing trips, delete trips, log in, and log out from the same application. This makes the admin side feel faster and easier to use.

The backend uses MongoDB because it is a NoSQL database that works well with JavaScript objects and JSON-style data. The trip data in this project does not require a complicated relational database structure, so MongoDB is a good fit. Mongoose also helped define the structure for trips and users while still keeping the flexibility of a NoSQL database. MongoDB stores both trip information and user authentication data in a way that connects cleanly with the Express API and Angular frontend.

## Functionality

JSON and JavaScript are related, but they are not the same thing. JSON is a data format, while JavaScript is the programming language used to write the application logic. In this project, JSON connects the Angular SPA, Express API, and MongoDB database. For example, when Angular requests trip data, the Express API returns the records in JSON format so Angular can display them on the page.

During the full stack process, I refactored the application several times to improve functionality and organization. Early in the project, trip data was rendered through static files and templates. Later, the application was changed to use API routes and MongoDB so trip data could be stored and retrieved from the database. This made the application more realistic because the frontend was no longer limited to static test data.

The Angular administrator side was built with reusable components such as TripListing, TripCard, AddTrip, EditTrip, Login, and Navbar. Each component has a specific responsibility, which makes the project easier to understand and maintain. For example, the TripCard component focuses on displaying one trip, while the AddTrip and EditTrip components handle form behavior. This structure made the administrator side easier to organize because each part of the interface had a clear purpose.

Using reusable UI components was one of the most helpful parts of working with Angular. Instead of writing the same code repeatedly, the application can reuse components to display trip cards, forms, and navigation. This makes the code cleaner, easier to update, and easier to test. If one part of the user interface needs to change, it can usually be changed in one component instead of being edited in several different places.

## Testing

Testing was important because it helped confirm that each part of the application was working correctly. The API endpoints were tested to make sure the application could retrieve, create, update, and delete trip records. GET requests were used to retrieve trip data from MongoDB. POST requests were used to add new trips. PUT requests were used to update existing trips. DELETE requests were used to remove trip records.

Postman was used to test the API endpoints before and after security was added. This helped confirm that the backend routes were working correctly and that the database was storing and returning the correct data. The Angular SPA was also tested in the browser to make sure trip data appeared correctly, forms submitted properly, and updates were reflected in the trip listing.

Security added another layer to testing. After login authentication was added, protected endpoints had to be tested with and without a token. A request without a valid Bearer token returned a 401 Unauthorized response, which showed that the route was protected. A request with a valid token was accepted and allowed the trip record to be updated. This showed that public users could still view trip information, while only logged-in administrators could make changes.

Testing also helped me understand how methods and endpoints work together in the project. Each HTTP method has a specific purpose. GET retrieves data, POST creates new data, PUT updates existing data, and DELETE removes data. The endpoint defines where the request is being sent, and the backend decides what controller logic should run. Once security was added, the application also had to check whether the request included a valid token before allowing protected actions.

## Security

The final version of the application includes administrator login and protected API endpoints. User passwords are not stored as plain text. The application uses salted and hashed passwords through the user model. When an administrator logs in successfully, the server returns a JSON Web Token.

The Angular SPA stores the token in local storage and sends it with protected requests through the JWT interceptor. This allows the Express API to verify whether the user is authorized before allowing changes to trip data. If the token is missing or invalid, the server returns a 401 Unauthorized response and blocks the request.

This security setup protects the administrator functions while still allowing public users to view trip information without logging in.

## Reflection

This course helped me understand how the different parts of a web application work together. Before this project, I understood some pieces of web development, but this course helped me connect the frontend, backend, API, database, and security into one working project. Building Travlr Getaways helped me see how an application can be organized from the customer-facing website to the administrator SPA.

I developed stronger skills with the MEAN stack, including MongoDB, Express, Angular, and Node.js. I also gained experience working with RESTful APIs, Mongoose models, Angular components, services, authentication, JSON Web Tokens, and API testing with Postman. These are skills I expect to keep using because many web applications depend on secure APIs, reusable frontend components, and database integration.

I also became more comfortable troubleshooting problems across different parts of the project. When something did not work, I had to check the browser, Angular services, API routes, controllers, models, Postman responses, and MongoDB records. That helped me stop guessing and start tracing where the problem was happening.

Overall, this course gave me a better foundation for building a web application from front to back. I now have more practice designing, building, testing, and securing an application using tools that are used in real full stack development.
