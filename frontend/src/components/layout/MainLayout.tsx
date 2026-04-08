import { type ReactNode } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

interface MainLayoutProps {
  children: ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="flex bg-[#f4fdf8] min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col relative w-full overflow-x-hidden">
        <Header />
        <main className="flex-1 p-6 md:p-8 overflow-y-auto">
          <div className="max-w-[1280px] w-full mx-auto pb-24">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
