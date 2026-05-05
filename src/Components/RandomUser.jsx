function RandomUser({ first, last, email, picture, gender }) {
  return (
    <div className="user-card">
      <h1>{first} {last}</h1>
      <img src={picture} alt={`${first} ${last}`} />
      <p className="email">{email}</p>
      <p className="gender">{gender}</p>
    </div>
  );
}
export default RandomUser;