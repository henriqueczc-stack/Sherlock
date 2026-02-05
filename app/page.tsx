import Image from "next/image";
import AuthForm from "@/components/AuthForm";

export default function LoginPage() {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left Side - Hero Image */}
      <div className="hidden lg:block relative overflow-hidden">
        <Image
          src="/sherlock-hero.jpg"
          alt="Sherlock Analytics"
          fill
          sizes="50vw"
          className="object-cover"
          priority
        />
        <div className="absolute bottom-0 left-0 right-0 p-10 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
          <div className="flex items-center gap-3 text-lg font-semibold mb-6 text-white">
            <div className="relative w-6 h-10">
              <Image src="/logo.png" alt="Logo" fill className="object-contain brightness-0 invert" />
            </div>
            <span>Sherlock</span>
          </div>
          <blockquote className="text-lg font-medium mb-2 text-white">
            &quot;Investigando padrões, prevenindo evasão.&quot;
          </blockquote>
          <p className="text-sm text-white/80">
            Análise inteligente de dados educacionais
          </p>
        </div>
      </div>

      {/* Right Side - Auth Form */}
      <div className="flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center lg:hidden mb-8">
            <div className="flex items-center justify-center gap-3 text-2xl font-bold mb-2">
              <div className="relative w-8 h-12">
                <Image src="/logo.png" alt="Logo" fill className="object-contain" />
              </div>
              <span>Sherlock</span>
            </div>
            <p className="text-muted-foreground">
              Análise inteligente de dados educacionais
            </p>
          </div>
          
          <AuthForm />
          
          <div className="text-center text-xs text-muted-foreground">
            <p>
              Ao continuar, você concorda com nossos{" "}
              <a href="#" className="underline hover:text-foreground">
                Termos de Serviço
              </a>{" "}
              e{" "}
              <a href="#" className="underline hover:text-foreground">
                Política de Privacidade
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
