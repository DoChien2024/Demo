import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import LoadingScreen from "../components/LoadingScreen";

export default function RootLayout({ userData, onLogout }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header userData={userData} onLogout={onLogout} />
      <main style={{ flex: 1 }}>
        <Suspense fallback={<LoadingScreen />}> 
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
// layout wrapper vs header/footer