// تعريف بيانات المستخدم الواحد
interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  image: string;     // رابط الصورة (string)
  age: number;
}

interface UsersResponse {
  users: User[];
  total: number;
}

// src/app/users/page.tsx
import Link from 'next/link';
import Image from 'next/image';
export default async function UsersPage() {
  const res = await fetch('https://dummyjson.com/users?limit=10');
  const data: UsersResponse = await res.json();

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Users Directory</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.users.map((user) => (
          <Link 
            key={user.id} 
            href={`/users/${user.id}`}
            className="flex items-center p-4 border rounded-lg hover:shadow-md transition"
          >
          <Image 
            src={user.image} 
            alt={user.firstName} 
            width={50}     
            height={50}    
            className="rounded-full mr-4"
            priority={user.id <= 5} 
          />
            <div>
              <p className="font-bold">{user.firstName} {user.lastName}</p>
              <p className="text-sm text-gray-500">{user.email}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}