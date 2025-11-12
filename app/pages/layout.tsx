
import Nav from '@/components/nav-tab'
export default function PagesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className='h-screen flex flex-col justify-normal' >
      <Nav></Nav>
      <div className='flex-1 w-screen'>
        {children}
      </div>
    </div>
  );
}
