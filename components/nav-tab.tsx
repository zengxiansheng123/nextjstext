import { EnvVarWarning } from "@/components/env-var-warning";
import { AuthButton } from "@/components/auth-button";
import { hasEnvVars } from "@/lib/utils";
import Image from 'next/image';
import logo from "@/image/logo.png"
import NavList from "@/components/nav-list"

export default function Home() {
  return (
      <div className="sticky top-0 w-full flex flex-col gap-20 mb-10" style={{backgroundColor:'rgba(25,35,63,1)'}} >
        <nav className="w-full flex justify-center border-b border-b-foreground/10 h-100">
          <div className="w-full max-w-5xl flex justify-between items-center p-3 px-5 text-sm">
            <div className="flex gap-5 items-center font-semibold">
              <Image src={logo} className="w-20 h-20" alt="" />
            </div>
            <div>
              <NavList />
            </div>
            {!hasEnvVars ? <EnvVarWarning /> : <AuthButton />}
          </div>
        </nav>
      </div>
  );
}
