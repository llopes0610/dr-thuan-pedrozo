import Link from "next/link";
import WhatsAppButton from "@/components/whatsapp/WhatsAppButton";

export default function NotFound() {
  return (
    <section className="container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="eyebrow justify-center">Erro 404</p>
      <h1 className="mt-4 text-4xl text-text md:text-5xl">Página não encontrada</h1>
      <p className="mt-4 max-w-md text-text-muted">O endereço pode ter mudado. Volte ao início ou fale diretamente com o advogado.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className="btn-outline">
          Voltar ao início
        </Link>
        <WhatsAppButton source="404" />
      </div>
    </section>
  );
}
