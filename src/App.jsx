import "./App.css";
import Card from "./components/Card";

function App() {

const jobs = [
  {
    id: 1,
    brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnCm1xNfvCva9lLJuoQe6muPjvuJciUyEqmmfps2T-ew&s=10",
    company: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$120/hr",
    location: "Mumbai, India"
  },
  {
    id: 2,
    brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVjO3xVpvGTUjedAjW1VILWHHJRuhK5juAfKpSKMK1qg&s=10",
    company: "Amazon",
    datePosted: "2 days ago",
    post: "UI/UX Designer",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$100/hr",
    location: "Bangalore, India"
  },
  {
    id: 3,
    brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQk-QAx3_pv1EjNiyRVsPhsSIZC88jdH--frNlkOUFqeg&s=10",
    company: "Microsoft",
    datePosted: "1 day ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$90/hr",
    location: "Hyderabad, India"
  },
  {
    id: 4,
    brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6YQ9jGHlcCzsr903MD0k_3NjDU9XjKUpiwwUdoAi8Kg&s",
    company: "Netflix",
    datePosted: "3 days ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$150/hr",
    location: "Mumbai, India"
  },
  {
    id: 5,
    brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM8a6bPbcPXqQ9dpAs2lwpwBT9Ds0YPoEWoGoFKf8NxA&s=10",
    company: "Spotify",
    datePosted: "6 days ago",
    post: "React Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$80/hr",
    location: "Pune, India"
  },
  {
    id: 6,
    brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVhxIOBdwbEGXJ4d1Vp-TNJu_0_s7ur-TqW553Idjlxw&s=10",
    company: "Adobe",
    datePosted: "4 days ago",
    post: "Product Designer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$110/hr",
    location: "Delhi, India"
  },
  {
    id: 7,
    brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScNlxDrxKkVDTdhr-YCaNFCHI5rvAJh5XaZHaspXjSMw&s=10",
    company: "Uber",
    datePosted: "7 days ago",
    post: "Data Analyst",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$75/hr",
    location: "Chennai, India"
  },
  {
    id: 8,
    brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_PRYiWokI2pro9oaa2awYWy7qBcSMpV0eaTerE6mRzQ&s=10",
    company: "Airbnb",
    datePosted: "2 days ago",
    post: "UX Researcher",
    tag1: "Part Time",
    tag2: "Mid Level",
    pay: "$95/hr",
    location: "Goa, India"
  },
  {
    id: 9,
    brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3EWdK2cfXrPGTbbDcTVV-q4YqerXSb2HDTaTjWoOj9w&s=10",
    company: "Meta",
    datePosted: "1 day ago",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$140/hr",
    location: "Bangalore, India"
  },
  {
    id: 10,
    brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvq-_DvX2DaDXkEenHUwlu71pBCPoKMh26lEzDMCTvpA&s=10",
    company: "Tesla",
    datePosted: "5 days ago",
    post: "Python Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$85/hr",
    location: "Pune, India"
  }
];

  return (
    <div className="parent">
      {jobs.map (function(ele){
        return <Card company={ele.company} datePosted={ele.datePosted} post={ele.post} tag1={ele.tag1} brandlogo={ele.brandlogo} tag2={ele.tag2} pay={ele.pay} location={ele.location} />
      })}
    </div>
  );
}

export default App;