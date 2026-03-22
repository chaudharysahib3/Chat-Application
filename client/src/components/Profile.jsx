// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import Nav from "./Chat/Nav";
// import { useProfile } from "../context/profileContext";
// import SelectAvatar from "./SelectAvatar";

// const Profile = () => {
//   const { userDetails } = useProfile();

//   const [formData, setFormData] = useState({});
//   const [selectedLink, setSelectedLink] = useState("");

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const response = await axios.put("/api/user/profile/update", {
//         ...formData,
//         avatarLink: selectedLink,
//       });

//       console.log(response.data);
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   useEffect(() => {
//     if (userDetails) {
//       setFormData(userDetails);
//     }
//   }, [userDetails]);

//   return (
//     <>
//       <Nav />

//       <h2>Update Profile</h2>

//       <form onSubmit={handleSubmit}>
//         <div>
//           <label>First Name</label>
//           <input
//             type="text"
//             name="firstName"
//             value={formData?.firstName || ""}
//             onChange={handleChange}
//             placeholder="First Name"
//             required
//           />
//         </div>

//         <div>
//           <label>Last Name</label>
//           <input
//             type="text"
//             name="lastName"
//             value={formData?.lastName || ""}
//             onChange={handleChange}
//             placeholder="Last Name"
//             required
//           />
//         </div>

//         <div>
//           <label>Email</label>
//           <input
//             type="text"
//             value={userDetails?.email || ""}
//             disabled
//           />
//         </div>

//         <SelectAvatar
//           setSelectedLink={setSelectedLink}
//           selectedLink={selectedLink}
//         />

//         <button type="submit">Update Profile</button>
//       </form>
//     </>
//   );
// };

const Profile=()=>{
  return <h1>Profile</h1>
};

export default Profile;