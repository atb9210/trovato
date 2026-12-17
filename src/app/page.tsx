import { redirect } from "next/navigation";

// senza sessione /annunci rimanda all'accesso demo
export default function Home() {
  redirect("/annunci");
}
