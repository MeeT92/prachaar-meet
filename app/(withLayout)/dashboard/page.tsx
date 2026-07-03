import Image from "next/image";
import Logo from "@/app/image/Logo.svg";

const DashboardPage = () => {
  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <div className="flex-1 flex items-center justify-center">
        <Image src={Logo} alt="logo" />
      </div>
    </div>
  );
};

export default DashboardPage;
