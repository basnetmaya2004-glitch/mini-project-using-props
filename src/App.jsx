import React from "react";
import Card from "./components/Card.jsx";
import "./index.css";


const App = () => {
  const jobOpenings = [
    {
      id: 1,
      brandLogo: "https://cdn-icons-png.flaticon.com/512/5968/5968870.png",
      companyName: "Amazon",
      datePosted: "5 days ago",
      post: "Frontend Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$45/hr",
      location: "Kathmandu, Nepal",
    },
    {
      id: 2,
      brandLogo: "https://cdn-icons-png.flaticon.com/512/300/300221.png",
      companyName: "Google",
      datePosted: "2 weeks ago",
      post: "Software Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$70/hr",
      location: "Bangalore, India",
    },
    {
      id: 3,
      brandLogo: "https://cdn-icons-png.flaticon.com/512/5969/5969020.png",
      companyName: "Microsoft",
      datePosted: "1 week ago",
      post: "Backend Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$55/hr",
      location: "Hyderabad, India",
    },
    {
      id: 4,
      brandLogo: "https://cdn-icons-png.flaticon.com/512/732/732084.png",
      companyName: "Apple",
      datePosted: "3 days ago",
      post: "iOS Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$80/hr",
      location: "Cupertino, USA",
    },
    {
      id: 5,
      brandLogo: "https://cdn-icons-png.flaticon.com/512/5968/5968764.png",
      companyName: "Meta",
      datePosted: "10 days ago",
      post: "React Developer",
      tag1: "Remote",
      tag2: "Mid Level",
      pay: "$65/hr",
      location: "Menlo Park, USA",
    },
    {
      id: 6,
      brandLogo: "https://cdn-icons-png.flaticon.com/512/5969/5969346.png",
      companyName: "Netflix",
      datePosted: "6 days ago",
      post: "Full Stack Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$85/hr",
      location: "Los Angeles, USA",
    },
    {
      id: 7,
      brandLogo: "https://cdn-icons-png.flaticon.com/512/5968/5968705.png",
      companyName: "Adobe",
      datePosted: "4 weeks ago",
      post: "UI/UX Engineer",
      tag1: "Part Time",
      tag2: "Junior Level",
      pay: "$40/hr",
      location: "Noida, India",
    },
    {
      id: 8,
      brandLogo: "https://cdn-icons-png.flaticon.com/512/5969/5969173.png",
      companyName: "Intel",
      datePosted: "2 days ago",
      post: "Embedded Software Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$60/hr",
      location: "Austin, USA",
    },
    {
      id: 9,
      brandLogo: "https://cdn-icons-png.flaticon.com/512/5969/5969129.png",
      companyName: "IBM",
      datePosted: "3 weeks ago",
      post: "Cloud Engineer",
      tag1: "Remote",
      tag2: "Senior Level",
      pay: "$58/hr",
      location: "Pune, India",
    },
    {
      id: 10,
      brandLogo: "https://cdn-icons-png.flaticon.com/512/5968/5968866.png",
      companyName: "Oracle",
      datePosted: "1 day ago",
      post: "Java Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$52/hr",
      location: "Bangalore, India",
    },
  ];

  

  return (
    <div className="parent">
      {jobOpenings.map(function(elem,idx){
        return <div key={idx}>
        <Card Key= {idx}company={elem.companyName} datePosted={elem.datePosted} post={elem.post} tags1={elem.tags1} pay={elem.pay} brandLogo={elem.brandLogo} tags2={elem.tags2} location={elem.location}/>
</div>
      
      })}
    </div>
  );
};

export default App;