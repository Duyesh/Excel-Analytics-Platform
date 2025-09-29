import React from "react";

function Home() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Welcome {user?.name ? `back, ${user.name}` : "to the Excel Analytics Platform"}!</h1>
    </div>
  );
}

// Tried some own stuff here
// function uploadFile() {
//   const file= JSON.parse(localStorage.getitem("file"));
 
//   return (
//     <div style = {{ padding:"2rem" }}>
//       <h2>Upload a file here </h2>
//     </div>
//   )
// }

export default Home;
