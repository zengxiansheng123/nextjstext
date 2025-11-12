
import { EnvVarWarning } from "@/components/env-var-warning";
import { AuthButton } from "@/components/auth-button";
import { hasEnvVars } from "@/lib/utils";
import Image from 'next/image';
import logo from "@/image/logo.png"
import HomePage from "@/app/pages/home/page"
import NavList from "@/components/nav-list"

export default function Home() {
  return (
    <div className="min-h-full flex flex-col items-center">
        <div className="w-2/3 mx-auto">
          <HomePage></HomePage>
        </div>
    </div>
  );
}
