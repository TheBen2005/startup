### Elevator Pitch
 The SAT/ACT is one of the most important tests students will ever take and it highly contributes to whether a student can attain the future they desire or not. My tutoring site will make it extremely easy for users to book appointments with their tutor. My hope is to save users the familiar pain of having to create an account to book an appointment, although the users will have the option to create a free account.
### Design
![Screenshot of a tutoring site landing page I am making for my CS class](public/figmalandingpage.png)
### Key features
* When users click "Book Online" from the landing page, they will be taken to a page displaying the tutors they can select from. For now it will be just me.
* After selecting their tutor, the available times will be displayed.
* I, the tutor, will have access to the admin portion of the site when I log in, which will be done in my backend logic checking the emails. I will be able to set my availability from here.
* After selecting the times they want, they will then be navigated to a page to input their first name, last name, email, and number. This information will be stored persistently in the database.
* After inputting their information, the user will be taken to a page with my Venmo QR code. They can submit my payment there and then click a button confirming their payment.
* After payment is confirmed, I will receive an email notification (external API) of the booking and will manually verify if they paid. 
* If they did not I can let them know through the contact information they provided
* Lessons will be given on zoom. I will reach out to the user and send them the zoom information
* If users create an account, their first name, last name, username, phone number, and password will be stored in the database. They will not have to reenter information on next booking once account is made.
### Technologies
* **HTML** - Uses correct HTML structure for booking pages, account creation page, and admin page
* **CSS**- Styling that makes UI look clean and easy on the eye
* **React**- Components for tutors when user is selecting tutor, components for time availability cards, venmo QR code card, and routing
* **Service**- Registration/login to create new user for those registering and login users by checking if provided information is correct. Tutor endpoint to retrieve tutor information for tutor cards. Available times to retrieve available times for time cards.
* **DB/login**- Storing contact information securely on account creation including email, phone number, name, username, and password. Also securely storing contact information when booking an appointment to include in email so I can contact them. When I, the tutor login I will be authenticated to view the site from the admin side where I will be able to set my availability. Storing tutor information for tutor cards that will include a name, photo, and the type of test they tutor.
* **Websocket**- When I edit the available times, that infromation will need to be updated on multiple users screens at once. ALso when a user books an appointment, it should display as booked for them and booked for other users as well
## Specification Deliverable

For this deliverable I:
* Completed all of the prerequisites
* Used Markdown properly using the Github documentation provided
* I created a compelling elevator pitch
* Description for key features and overall site flow
* Description for how I will use each of the technologies
* A sketch of my application

## AWS deliverable

For this deliverable I:
* **Rented EC2 server** - I got a t3.nano
* **Leased a domain name** - My domain can be accessed from [benstutors.com](https://benstutors.com/)
* **Learned difference between HTTP and HTTPS** - HTTP requests are sent across the network and a computer in between the browser request and server can intercept this message. HTTPS cleverly encrypts/decrypts the infromation in the request
* Learned what EC2, elastic Ips, SSH, DNS, security groups, Caddy, and many other concepts involved with setting up my server on AWS.

## HTML deliverable

For this deliverable I:
* Built out HTML for each page and future components of my application.
* Properly used HTML tags including nav, footer, header, body, and main.
* Made full user flow for application with links to take user to correct location on the application
* Provided all textual content and images for application
* Provided placeholders for database data, websocket data, login, 3rd party API call, and other future dynamic information. The third party API I will use is likely resend.com
* Database data placeholder include tutor infromation and available times
* Websockets will be used to display available times live to all users. When one user boks an appointment at a certain time that will be shown on all users screens
* 3rd Party API call placeholder. Will most likely be using resend.com as my external API to send me an email
* Deployed my application and the simon subdomain
* My startup domain can be accessed from [startup.benstutors.com](https://startup.benstutors.com)

## CSS deliverable
For this deliverable I:
* Styled my pages with appealing colors. I wanted the UI to look very simplistic and easy on the eye for the users
* I used Bootstrap as my CSS framework inclduing btn, card, alter classes and rounded-pill, ms-auto, text-start utilities
* All elements I styled using CSS
* I used both flexbox and grid to arrange elements side by side and on top of one another. I also made sure to make elements responsive to windox resizing. One example of this is my card class which is set to fill the width to the width of its parent on smaller screens, and 300 pixles on bigger ones. I also made elements responsive to window resizing on my time slot grids which fill as many elements 140 pixels wide in a row that can be fit in a row and move to the next line when the row space is filled.
* I used two imported fonts: Schibsted Grotesk and Newsreader
* I used every each of the types of selectors including elements, classes, an Id, pseudo selectors. AN example of an element I used is body and footer. One example of a class I used is .slot. I used Id once in the selection bar for the alert tag that opens after a user chooses a time.
* My startup domain can be accessed from [startup.benstutors.com](https://startup.benstutors.com/index.html)

## React Phase 1: Routing deliverable
For this deliverable I:
* Completed all prerequisites including completing the Simon React routing and deploying it, and understanding vite, Node.js, and all of the other prerequisites for this deliverable
* Bundled using Vite
* **Components**- I have 8 components made for each of my pages. I have the info, landing, login, payment, setavailability, signup, times, and tutors each as their own individual components. Each of these components import their own CSS file and bootstrap is also imported on app.jsx
* **Router**- I have my routing set up in app.jsx. The routers routes the body of the page to use the correct component based on the URL path and I have a route for each of my 8 components and a route for a URL path that is not recognized.
* My startup domain can be accessed from [startup.benstutors.com](https://startup.benstutors.com/)

## React Phase 2: Reactivity
For this deliverable I:
* Completed the required prerequisites and deployed Simon App after studying it
* I incoporated a login system to simulate how it will be when my back end is built out. A user object is created including the firstname and email and stored in local storage as JSON text. When the user is logged in, the "login/register button" transforms to a dropdown button where the user is given the option to logout. Logged in users do not have to include information details when logged in. Also, when logging in, me the tutor, is taken to the page where my availability can be set. To see this from the tutors perspective you can log in as 'bensfakeemail@outlook.com' as your email.
* Tutor cards are now individual components which takes the image, score, name, and test as props to display information unique for each tutor card. Also, an onselect prop is passed in down the hierarchy of app.jsx to tutors.jsx to the tutor card, so that when a tutor is selected, the currently selected tutors infromation can be used on other components in the app. Also the tutors page has a get tutors function which will be later replaced with the real API call to fetch tutors to display on the page.
* The times available page now is dynamic based on my availability I set and also calls the getdays function which will later be placed by an API call for the times. The messages on the screen are dynamic. Also I have my fake websocket connection with the 1:00pm slot disappearing after 8 seconds, which simulates another student booking that slot.
* The "I paid button" now mocks the API call that will send me the email with my contact information. Following the payment the user is navigated to the home page where the banner is displayed confirming their payment. 
* The setavailability page is dynamic and allows me, the tutor, to select my available times. My times are updated in the users page where they see my availability. For now however, when I modify the time its set in my local storage so not updating for exteneral users but this will be fixed wghen the back end is built out.
* Correctly used Use effect and state to make my web page dynamic and mock functionality. Used useffect on pages such as tutors, time, and payment to mock API call. Used use effect in to reset saved state. Used state throughout every component in my application and shared state in App.
* My image for Matt with his score, which is my brother, is still just of me. I do not have a good picture of him and will likely replace this picture later
* My startup domain is available at [startup.benstutors.com](https://startup.benstutors.com/)

## Service Deliverable
For this deliverable I:
* Created login, Sign up and logout endpoints. Signup endpoint checks if user already exists and if they do not it creates them as a user with their password stored as a hash. Logout endpoint clears the users cookie in the browser and removes their authentication token. Login checks if the user exists and if they exist it compares the password in the request hashed to the hashed password stored in the users array (which will soon be the database). All changes update state in front end accordingly including errors to log in.
* Incorporated other endpoints necessary to complete application. Tutors endpoint to fetch information for tutor cards. Availabilty endpoint so me, the tutor, can update my availability. The new available times and days will then be displayed for students. Booking endpoint to insert booking infromation in bookings array which will later be in database. bookings endpoint to make some times booked on tutors availability. Tutor/tutorid/days endpoint to grab correct days and time for tutor. All changes update state in front end accordingly including the errors.
* Third party API call to email.JS in sendbookingemail.js file to send me emails notifying me of bookings and student information so I can send them my zoom details. I tested it and confirmed it works!
* The set availabilty endpoint requires an auth token to verify the user exists. It then searches the array (database soon) and finds the user with the matching authentication token and finds if they are a tutor or not.
* Verify Auth is middleware used to verify user is authenticated.
* My startup domain is available at [startup.benstutors.com](https://startup.benstutors.com/)

## DB/Login Deliverable
For this deliverable I:
* Completed prerequisites for deliverable including all of the readings.
* Made all my back end functions query my Mongo Database rather than data structures in memory. This includes storing tutors in a tutor collection, storing users in a user collection, fetching users from collection both by token and by email, Updating user to remove authentication, adding bookings, updating available tutor times, fetching all tutors in collection for tutor page, fetching tutor by Id, and everything necessary for my application. These Database queries are called by my back end functions in index.js and the queries themselves are in database.js.
* My startup domain is available at [startup.benstutors.com](https://startup.benstutors.com/)

## Websocket Deliverable
For this deliverable I:
* Completed the prerequisites for the deliverable including the readings and deploying Simon.
* Backend listens for websocket connection. Server is handed to peer proxy to upgrade to websocket connection from normal http.
* Front end makes Websocket connection in bookingNotifier.js.
* When POST /booking endpoint is hit on server, users on time page with websocket connection get an updated front end with the new available times. Server sends back data object which has day, time, and tutor which is necessary information to update front end.
* Available times for tutors now update in real time without having to refresh the page
* My startup domain is available at [startup.benstutors.com](https://startup.benstutors.com/)
* I am now done! My full stack web application is now complete.
