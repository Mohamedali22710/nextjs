// app/users/[id]/page.tsx
import Image from 'next/image';
import { Metadata } from 'next';

async function getUser(id: string) {
  try {
    // تأكد من المسار الصحيح: users وليس user
    const res = await fetch(`https://dummyjson.com/users/${id}`);
    if (!res.ok) return null;
    return res.json();
  } catch (error) {
    console.error("Fetch error:", error);
    return null;
  }
}

// 1. الميتا داتا الديناميكية مع عمل await للـ params
export async function generateMetadata({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}): Promise<Metadata> {
  const { id } = await params; // خطوة إجبارية في Next 15
  const user = await getUser(id);

  if (!user) return { title: 'User Not Found' };

  return {
    title: `${user.firstName} ${user.lastName} | Profile`,
    description: `Details for ${user.firstName} ${user.lastName}`,
  };
}

export default async function UserDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params; // لازم await هنا كمان
  const user = await getUser(id);

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-slate-400">
        <h1 className="text-2xl font-bold">User Not Found</h1>
        <p>ID: {id}</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
      <div className="h-32 bg-gradient-to-r from-blue-600 to-indigo-700"></div>
      <div className="relative px-8 pb-8">
        <div className="absolute -top-16 left-8">
          <div className="p-1 bg-slate-900 rounded-2xl">
            {user.image && (
              <Image
                src={user.image}
                alt={user.firstName}
                width={128}
                height={128}
                className="rounded-xl bg-slate-800 object-cover"
                priority // عشان الصورة تحمل بسرعة لأنها أهم عنصر في الصفحة
              />
            )}
          </div>
        </div>
        <div className="pt-16 text-white">
          <h1 className="text-3xl font-bold">{user.firstName} {user.lastName}</h1>
          <p className="text-blue-400">@{user.username}</p>
          <div className="mt-8 grid grid-cols-2 gap-4 border-t border-slate-800 pt-6">
            <p className="text-slate-400 text-sm">Email: <span className="text-slate-200 block">{user.email}</span></p>
            <p className="text-slate-400 text-sm">Phone: <span className="text-slate-200 block">{user.phone}</span></p>
          </div>
        </div>
      </div>
    </div>
  );
}