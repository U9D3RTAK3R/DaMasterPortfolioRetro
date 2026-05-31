import { profileData } from '../../data/profile';

export default function Profile() {
  return (
    <div className="profile-container">
      <div className="profile-photo">
        {profileData.photoPlaceholder}
      </div>
      <div className="profile-name">{profileData.name}</div>
      <div className="profile-title">{profileData.title}</div>
      <div className="profile-bio">{profileData.bio}</div>
    </div>
  );
}
