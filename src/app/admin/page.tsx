import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export default async function AdminDashboard() {
  const session = await getServerSession();
  if (!session) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">M2 Orchestration CMS</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h2 className="text-xl font-semibold mb-2">Pages</h2>
            <p className="text-gray-500 mb-4">Manage website pages and content blocks.</p>
            <button className="bg-black text-white px-4 py-2 rounded">View Pages</button>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h2 className="text-xl font-semibold mb-2">Media</h2>
            <p className="text-gray-500 mb-4">Manage images and uploaded files.</p>
            <button className="bg-black text-white px-4 py-2 rounded">View Media</button>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h2 className="text-xl font-semibold mb-2">Settings</h2>
            <p className="text-gray-500 mb-4">Manage global SEO and configuration.</p>
            <button className="bg-black text-white px-4 py-2 rounded">View Settings</button>
          </div>
        </div>
      </div>
    </div>
  );
}
