import Link from "next/link";
import { users } from "../data";

// Next.js gives us the dynamic part of the URL (userId) inside "params"
// Example: visiting /users/2 means params.userId === "2"
type Props = {
  params: {
    userId: string;
  };
};

export default function UserDetailsPage({ params }: Props) {
  const { userId } = params;

  // find the user that matches the id in the URL
  const user = users.find((u) => u.id === userId);

  // simple check in case someone types a wrong id in the URL
  if (!user) {
    return (
      <div>
        <h1>User not found</h1>
        <Link href="/users" className="back-link">
          ← Back to Users
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1>User Details</h1>

      <div className="details-box">
        <p>Details of {user.name}</p>
        <p>User ID: {user.id}</p>
      </div>

      <Link href="/users" className="back-link">
        ← Back to Users
      </Link>
    </div>
  );
}
