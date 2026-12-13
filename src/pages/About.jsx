import { useCollection } from "../context/CollectionContext.jsx";

function About() {
  const { profile } = useCollection();
  return (
    <section className="about-page">
      <p className="eyebrow">YOUR PROFILE</p><h1>About me</h1>
      <div className="profile-card"><div className="profile-avatar">{profile.name.trim().charAt(0).toUpperCase()}</div><div><p className="eyebrow">READER</p><h2>{profile.name}</h2><p className="profile-id">Student ID · {profile.studentId}</p></div></div>
      <p className="about-note">A personal reading space for keeping track of good stories, new ideas, and every book along the way.</p>
    </section>
  );
}

export default About;
