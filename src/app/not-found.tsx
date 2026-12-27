import Link from "next/link";
import { MascotPose } from "@/components/art/Mascot";

export default function NotFound() {
  return (
    <section className="py-24">
      <div className="wrap max-w-xl text-center">
        <MascotPose pose="thinking" priority className="mx-auto h-32 w-auto" sizes="200px" />
        <h1 className="display-lg mt-6">This line goes nowhere.</h1>
        <p className="lede mt-3">The page moved or never existed. Pick a door instead.</p>
        <Link href="/" className="btn btn-primary mt-8">Back home</Link>
      </div>
    </section>
  );
}
