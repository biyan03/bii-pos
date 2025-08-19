import Image from "next/image";
import LoginPage from "./login/page";
import { hashPassword } from "@/utils/hash";

export default function Home() {
  return <LoginPage/>;
}
