import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { toKyrgyzProfile } from "../utils/kyrgyzProfile";

const USER_API = "https://jsonplaceholder.typicode.com/users";

function UserDetails() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function fetchUserById() {
      try {
        setIsLoading(true);
        setError("");

        const response = await fetch(`${USER_API}/${id}`);
        if (!response.ok) {
          throw new Error("Пользователь не найден");
        }

        const data = await response.json();
        const kyrgyzUser = toKyrgyzProfile(data);

        if (!ignore) {
          setUser(kyrgyzUser);
        }
      } catch (fetchError) {
        if (!ignore) {
          setError(fetchError.message || "Произошла ошибка");
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    fetchUserById();

    return () => {
      ignore = true;
    };
  }, [id]);

  return (
    <main className="user-details">
      <section className="user-details_container">
        <Link className="user-details_back" to="/users">
          Назад к списку
        </Link>

        {isLoading && <p className="user-details_state">Загрузка...</p>}
        {error && !isLoading && <p className="user-details_state user-details_state_error">{error}</p>}

        {!isLoading && !error && user && (
          <article className="user-details_card">
            <h1 className="user-details_title">{user.name}</h1>
            <p className="user-details_item"><span className="user-details_label">ID:</span> {user.id}</p>
            <p className="user-details_item"><span className="user-details_label">Username:</span> {user.username}</p>
            <p className="user-details_item"><span className="user-details_label">Email:</span> {user.email}</p>
            <p className="user-details_item"><span className="user-details_label">Phone:</span> {user.phone}</p>
            <p className="user-details_item"><span className="user-details_label">Website:</span> {user.website}</p>
            <p className="user-details_item"><span className="user-details_label">Company:</span> {user.company?.name}</p>
            <p className="user-details_item"><span className="user-details_label">City:</span> {user.address?.city}</p>
          </article>
        )}
      </section>
    </main>
  );
}

export default UserDetails;
