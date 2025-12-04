import { Loader2 } from 'lucide-react'



export default function Home() {

  return (

    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-[#0a0e1a] via-[#0d1520] to-[#0a0e1a]">

      <div className="animate-spin">

        <Loader2 className="w-10 h-10 text-cyan-400" />

      </div>

    </div>

  );

}

