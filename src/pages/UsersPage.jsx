import { useEffect, useState } from "react";
import UserCard from "../components/UserCard";
import { toKyrgyzProfile } from "../utils/kyrgyzProfile";

const USERS_API = "https://jsonplaceholder.typicode.com/users";

function UsersPage() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function fetchUsers() {
      try {
        setIsLoading(true);
        setError("");

        const response = await fetch(USERS_API);
        if (!response.ok) {
          throw new Error("Не удалось загрузить пользователей");
        }

        const data = await response.json();
        const kyrgyzUsers = data.slice(0, 5).map(toKyrgyzProfile);

        if (!ignore) {
          setUsers(kyrgyzUsers);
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

    fetchUsers();

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <main className="users-page">
      <section className="users-page_container">
        <h1 className="users-page_title">Список пользователей</h1>

        {isLoading && <p className="users-page_state">Загрузка...</p>}
        {error && !isLoading && <p className="users-page_state users-page_state_error">{error}</p>}

        {!isLoading && !error && (
          <div className="users-page_grid">
            {users.map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default UsersPage;
