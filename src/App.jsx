import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import RandomUser from "./Components/RandomUser.jsx";

function App() {
  const [users, setUsers] = useState(null);
  const [page, setPage] = useState(0);
  useEffect(() => {
    fetch(`https://api.freeapi.app/api/v1/public/randomusers?page=${page || 1}&limit=10`)
      .then((res) => res.json())
      .then((result) => {
        // console.log("",result.data);
        setUsers(result.data);
        
      })
      .catch((err) => console.log(err));
  }, [page + 1]);
  if (!users) return <div className="app-header"><h1>Loading...</h1></div>;
console.log(users);

  return (
    <>
    <h1>Random Users</h1>
    <div className="app-container">

      <RandomUser 
        first={users?.data[0]?.name?.first}
        last={users?.data[0]?.name?.last}
        email={users?.data[0]?.email}
        picture={users?.data[0]?.picture?.large}
        gender={users?.data[0]?.gender}
      />
      <RandomUser 
        first={users?.data[1]?.name?.first}
        last={users?.data[1]?.name?.last}
        email={users?.data[1]?.email}
        picture={users?.data[1]?.picture?.large}
        gender={users?.data[1]?.gender}
      />
      <RandomUser 
        first={users?.data[2]?.name?.first}
        last={users?.data[2]?.name?.last}
        email={users?.data[2]?.email}
        picture={users?.data[2]?.picture?.large}
        gender={users?.data[2]?.gender}
      />
      <RandomUser 
        first={users?.data[3]?.name?.first}
        last={users?.data[3]?.name?.last}
        email={users?.data[3]?.email}
        picture={users?.data[3]?.picture?.large}
        gender={users?.data[3]?.gender}
      />
      <RandomUser 
        first={users?.data[4]?.name?.first}
        last={users?.data[4]?.name?.last}
        email={users?.data[4]?.email}
        picture={users?.data[4]?.picture?.large}
        gender={users?.data[4]?.gender}
      />
      <RandomUser 
        first={users?.data[5]?.name?.first}
        last={users?.data[5]?.name?.last}
        email={users?.data[5]?.email}
        picture={users?.data[5]?.picture?.large}
        gender={users?.data[5]?.gender}
      />
      <RandomUser 
        first={users?.data[6]?.name?.first}
        last={users?.data[6]?.name?.last}
        email={users?.data[6]?.email}
        picture={users?.data[6]?.picture?.large}
        gender={users?.data[6]?.gender}
      />
      <RandomUser 
        first={users?.data[7]?.name?.first}
        last={users?.data[7]?.name?.last}
        email={users?.data[7]?.email}
        picture={users?.data[7]?.picture?.large}
        gender={users?.data[7]?.gender}
      />
      <RandomUser 
        first={users?.data[8]?.name?.first}
        last={users?.data[8]?.name?.last}
        email={users?.data[8]?.email}
        picture={users?.data[8]?.picture?.large}
        gender={users?.data[8]?.gender}
      />
      

      
      
      
      <div className="button-group">
        <button 
          className="nav-button previous"
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
        >
          Previous
        </button>
        <button 
          className="nav-button next"
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
        
      </div>
    </div>
    </>
    
  );
}

export default App;
  