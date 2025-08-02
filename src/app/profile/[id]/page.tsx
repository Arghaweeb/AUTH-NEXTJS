// src/app/profile/[id]/page.tsx

interface PageProps {
  params: {
    id: string;
  };
}

export default function UserProfile({ params }: PageProps) {
    
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1>Profile</h1>
      <hr />
      <p className="text-3xl">
        Profile page{" "}
        <span className="p-2 ml-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600 text-white">
          {params.id}
        </span>
      </p>
    </div>
  );
}
