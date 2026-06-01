import { profileData } from '../../data/profile';
import pfp from '../../assets/pfp.jpg';

export default function Profile() {
  return (
    <div className="profile-container">
      <div className="profile-photo">
        <img className="profile-pfp" src={pfp} alt={profileData.name} />
      </div>
      <div className="profile-name">{profileData.name}</div>
      <div className="profile-title">{profileData.title}</div>
      <div className="profile-bio">{profileData.bio}</div>
    </div>
  );
}
