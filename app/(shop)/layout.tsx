import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getServerUser } from '@/lib/server';

export default async function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getServerUser();

  return (
    <>
      <Navbar user={user} />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
