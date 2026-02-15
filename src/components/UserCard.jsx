import { Link } from "react-router-dom";

function UserCard({ user }) {
  return (
    <article className="user-card">
      <h2 className="user-card_name">{user.name}</h2>
      <p className="user-card_item">
        <span className="user-card_label">Username:</span> {user.username}
      </p>
      <p className="user-card_item">
        <span className="user-card_label">Email:</span> {user.email}
      </p>
      <p className="user-card_item">
        <span className="user-card_label">Phone:</span> {user.phone}
      </p>

      <Link className="user-card_button" to={`/users/${user.id}`}>
        Подробнее
      </Link>
    </article>
  );
}

export default UserCard;
