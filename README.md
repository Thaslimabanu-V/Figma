# Ex09 Event Registration Web Application
# Date:05.12.26
# AIM:
To design, develop and deploy a web application for event registration.

# DESIGN STEPS:
## Step 1:
Create a new frame.

## Step 2:
Select any one preset size of your choice.

## Step 3:
Select the shapes you need.

## Step 4:
Import images as needed.

## Step 5:
Create pages based on your need and link them.

## Step 6:
Validate the HTML and CSS code.

## Step 6:
Publish the website in the given URL.

# DESIGN TOOL:
Figma

# CODE:

```
<!DOCTYPE html>
<html>
<head>
    <title>College Event Registration</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <h1>College Event Registration</h1>
    <p class="welcome">Welcome! Register for Saveetha event.</p>

    <div class="container">
        <h2>Event Details</h2>
        <p><b>Event Name:</b> Tech Fest 2026</p>
        <p><b>Date:</b> 22 December 2026</p>
        <p><b>Venue:</b> College Auditorium</p>
        <p><b>Description:</b> Join us for technical events, games and fun activities.</p>

        <hr>

        <h2>Registration Form</h2>

        <form id="registerForm">
            <label>Student Name:</label>
            <input type="text" id="studentName" placeholder="Enter your name" required>

            <label>Register Number:</label>
            <input type="text" id="registerNumber" placeholder="Enter your register number" required>

            <label>Email:</label>
            <input type="email" id="email" placeholder="Enter your email" required>

            <label>Phone Number:</label>
            <input type="tel" id="phone" placeholder="Enter your phone number" required>

            <label>Select Event:</label>
            <select id="event" required>
                <option value="">Choose an event</option>
                <option value="Web Design">Web Design</option>
                <option value="Paper Presentation">Paper Presentation</option>
                <option value="Quiz Competition">Quiz Competition</option>
                <option value="Coding Contest">Coding Contest</option>
            </select>

            <button type="submit">Register</button>
        </form>

        <p id="message"></p>
    </div>

    <footer>
        <p>BY Thaslima </p>
    </footer>

    <script src="script.js"></script>
</body>
</html>

```
# OUTPUT:

![alt text](image.png)

# RESULT:
The program to design, develop and deploy a web application for event registration is completed successfully.
