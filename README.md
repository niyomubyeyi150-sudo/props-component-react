# Classwork: Build a Team Directory with React Props

## 1. Project Description

In this classwork, you are required to build a **Team Directory application** using React.

The application should display a list of team members. Each member should have a name, role, city, skills and availability status.

Instead of writing separate JSX for every team member, you must create reusable React components and pass information between them using props.

The main objective is to practice breaking a user interface into smaller components and understanding how data flows from a parent component to its children.

## 2. What You Are Required to Build

Your application must display:

- A page heading: Meet Our Team.
- The total number of team members.
- The number of available team members.
- A collection of team member cards.
- Each member's name, role, city and skills.
- An availability badge showing Available or Busy.
- A View Profile button on every member card.

You must add at least **five team members** to your application.

## 3. Project Requirements

### Part A: Plan Your Components (10 Minutes)

Before writing code, plan how your application will be divided into components.

Your component structure should follow this hierarchy:

```text
App
└── TeamDirectory
    ├── TeamHeader
    └── Panel
        └── MemberGrid
            └── MemberCard
                └── StatusBadge
```

For each component, understand its responsibility:

| Component | Responsibility |
|---|---|
| App | Main application component |
| TeamDirectory | Manages the directory page |
| TeamHeader | Displays the page title and team statistics |
| Panel | Provides a reusable content wrapper |
| MemberGrid | Displays all team member cards |
| MemberCard | Displays one member's information |
| StatusBadge | Displays the member's availability |

### Part B: Create Team Data (15 Minutes)

Create a file named `team.js` inside `src/data/`.

Create an array containing at least five team members.

Each member must have the following properties:

| Property | Description | Example |
|---|---|---|
| id | Unique member identifier | 1 |
| name | Full name | Aline Uwase |
| role | Job position | Frontend Developer |
| city | Member's location | Kigali |
| available | Availability status | true |
| skills | Array of skills | ['React', 'CSS'] |

**Important requirements:**

- Every member must have a unique ID.
- Use strings for names, roles and cities.
- Use a boolean for availability.
- Use an array for skills.
- Keep all team information inside the data file rather than hard-coding it in individual cards.

### Part C: Build Reusable Components (20 Minutes)

Create the following components inside `src/components/`.

**1. MemberCard.jsx**

This component displays one team member.

It must:
- Receive a member object through props.
- Use destructuring to access member information.
- Display the name, role, city and skills.
- Use default values for optional properties.
- Display the StatusBadge component.
- Include a View Profile button.

**2. StatusBadge.jsx**

This component displays whether a member is available.

It must:
- Receive an `available` boolean prop.
- Display Available when the value is true.
- Display Busy when the value is false.
- Use different Tailwind styles for each status.

**3. Panel.jsx**

This component creates a reusable content wrapper.

It must:
- Receive a `title` prop.
- Receive and display `children`.
- Wrap the MemberGrid component inside the panel.

**4. MemberGrid.jsx**

This component displays the collection of team members.

It must:
- Receive the members array through props.
- Use `.map()` to create a MemberCard for each member.
- Pass the individual member object to MemberCard.
- Use the member's unique ID as the React key.
- Display a message when the array is empty.

### Part D: Implement Callbacks, Spread and Pure Rendering (20 Minutes)

Now add the required functionality.

**1. Callback Props**

When a user clicks View Profile:

- The button must call an `onSelect` function.
- The function must be passed from TeamDirectory.
- It must travel through MemberGrid to MemberCard.
- When clicked, it must log the selected member's name in the browser console.

**2. Spread Syntax**

Demonstrate how to pass multiple props using spread syntax.

For example, create an object containing badge properties and pass it to a component using `{...badgeProps}`.

Also demonstrate how the order of props affects which value takes precedence.

**3. Pure Rendering**

Calculate the following:

- Total number of team members.
- Total number of available members.

Use array methods such as `.filter()` and `.length`.

Do not:
- Modify the original member objects.
- Change the original members array.
- Sort the incoming array directly.

### Part E: Test Your Application (10 Minutes)

Before completing the classwork, test the following:

1. Does the application display at least five team members?
2. Does every member show the correct information?
3. Does the availability badge display the correct status?
4. Does the application display the correct total team count?
5. Does the available count match the data?
6. Does the empty list message work?
7. Do default prop values work when a property is omitted?
8. Does clicking View Profile log the correct member?
9. Are stable keys used when rendering members?
10. Are there any errors or React warnings in the browser console?

## 4. Required Project Structure

Organize your files as follows:

```text
src/
│
├── components/
│   ├── MemberCard.jsx
│   ├── MemberGrid.jsx
│   ├── Panel.jsx
│   └── StatusBadge.jsx
│
├── data/
│   └── team.js
│
├── pages/
│   └── TeamDirectory.jsx
│
├── App.jsx
├── main.jsx
└── index.css
```

You may create additional components when necessary, such as `TeamHeader.jsx`.

## 5. Expected Application Output

When you run your application, you should see a Team Directory page similar to this structure:

```text
              MEET OUR TEAM

       5 Members | 3 Available

       TEAM DIRECTORY

  ┌────────────────────┐
  │ Aline Uwase        │
  │ Frontend Developer │
  │ Kigali             │
  │ Skills: React, CSS │
  │ Available          │
  │ [View Profile]     │
  └────────────────────┘

  ┌────────────────────┐
  │ Eric Mugabo        │
  │ Backend Developer  │
  │ Huye               │
  │ Skills: Node, SQL  │
  │ Busy               │
  │ [View Profile]     │
  └────────────────────┘

       Other members...
```

The displayed information must come from your team array, not from repeated hard-coded cards.

## 6. Final Submission Checklist

Before submitting, confirm that you have completed everything:

- [ ] Created the Team Directory application.
- [ ] Added at least five team members.
- [ ] Planned and implemented the component hierarchy.
- [ ] Passed data using props.
- [ ] Used props destructuring and default values.
- [ ] Implemented the children prop.
- [ ] Used callback props for the View Profile buttons.
- [ ] Demonstrated spread syntax.
- [ ] Calculated team statistics.
- [ ] Avoided mutating props and original data.
- [ ] Used unique keys when rendering lists.
- [ ] Organized components into separate files.
- [ ] Tested the application successfully.

## 7. How to Run the Project

Start your Vite development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal and test the application in your browser.

## 8. Optional Challenge

If you complete all the required tasks:

- Divide team members into categories such as Frontend and Backend.
- Use `.filter()` to create separate arrays.
- Reuse the same MemberGrid component to display each category.

Do not modify the original team array.

---

**Final Goal:** Build a working, reusable Team Directory application that demonstrates your understanding of React components, props, destructuring, default values, children, callback functions, spread syntax and pure rendering.