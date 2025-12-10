import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="text-center">
        <h1 className="text-h1 font-semibold text-gray-950 mb-4">
          Room Not Found
        </h1>
        <p className="text-body text-gray-400 mb-8">
          The room you're looking for doesn't exist or has been removed.
        </p>
        <Link href="/dashboard">
          <Button variant="primary">Back to Dashboard</Button>
        </Link>
      </div>
    </div>
  );
}

