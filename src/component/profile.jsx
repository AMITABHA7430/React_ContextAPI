import react,{useState,useContext} from 'react'
import UserContext from '../context/UserContext';

function Profile() {
  const { user } = useContext(UserContext);

 if (!user) {
  return <div>Please log in to view your profile.</div>;
 }

  return (
    <div>
        <h1>Welcome to your profile</h1>
      <h1>Profile</h1>
      <p>Username: {user.username}</p>
    
    </div>
  );
}

export default Profile;
