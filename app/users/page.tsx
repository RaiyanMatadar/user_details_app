import Link from "next/link";
import { users } from "./data";

// This page shows the list of all users.
export default function UsersPage() {
  return (
    <div>
      <h1>Users List</h1>

      <div className="user-list">
        <ul>
          {users.map((user) => (
            <li key={user.id}>
              {/* this take us to the dynamic route app/users/[userId]/page.tsx */}
              <Link href={`/users/${user.id}`} className="user-link">
                {user.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
