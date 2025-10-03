export default function ProfileCard() {
  return (
    <div className="card">
      <img src="/profile.jpg" alt="Profile" className="profile-img" />
      <h2>Richard Cahulogan</h2>
      <p><strong>Age:</strong> 20</p>
      <p>A passionate IT student who loves coding, cooking, and playing.</p>

      <h3>My Skills</h3>
      <div className="skills">
        <span>Coding</span>
        <span>Cooking</span>
        <span>Playing</span>
      </div>
    </div>
  );
}
