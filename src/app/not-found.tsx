import Image from "next/image";
import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center h-screen w-full bg-[#F3F3FA] p-11">
      <Image
        src={"/imgs/not-found.png"}
        alt="Not Found"
        width={461}
        height={490}
        className="h-fit"
      />
      <h2 className="text-blue-400 font-bold text-center text-2xl mt-12">Página No encontrada</h2>
      <Link
        href="/intranet"
        className="mt-4 px-6 py-3 bg-blue-200 text-white rounded-lg hover:bg-blue-400 transition-colors w-full max-w-[300px] text-center duration-300"
      >
        Regresar
      </Link>
    </div>
  );
}