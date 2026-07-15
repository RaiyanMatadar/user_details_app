import Link from "next/link";

// Simple home page with a link to the users page
export default function Home() {
  return (
    <div>
      <h1>Welcome!</h1>
      <p>
        Go to the{" "}
        <Link href="/users" className="user-link">
          Users Page
        </Link>
      </p>
    </div>
  );
}
