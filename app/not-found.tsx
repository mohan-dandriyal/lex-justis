import Button from "@/components/ui/Button";
import { ui } from "@/data/content";

export default function NotFound() {
  const nf = ui.notFound;
  return (
    <section className="relative overflow-hidden bg-cream">
      <div className="line-pattern absolute inset-0" aria-hidden="true" />
      <div className="container-site relative flex min-h-[70vh] flex-col items-start justify-center py-24">
        <p className="font-serif text-[9rem] leading-none text-gold italic sm:text-[14rem]">{nf.code}</p>
        <h1 className="text-5xl sm:text-6xl xl:text-[4.75rem] [overflow-wrap:anywhere] mt-4 max-w-2xl text-wine">{nf.title}</h1>
        <p className="mt-6 max-w-lg text-lg text-muted">{nf.text}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button href={nf.primary.url}>{nf.primary.label}</Button>
          <Button href={nf.secondary.url} variant="outline">
            {nf.secondary.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
