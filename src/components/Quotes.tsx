import Image from "next/image";

export function Quotes() {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-24 sm:px-12 md:py-32">
      <div className="mx-auto max-w-4xl text-center">
        <blockquote className="mb-12 text-2xl font-medium tracking-tight text-balance sm:text-3xl md:text-4xl">
          &ldquo;The pea shoots turn up still cold from the room they grew in. Nothing
          else we buy tastes that specific.&rdquo;
        </blockquote>
        <div className="flex flex-col items-center gap-4">
          {/* Placeholder portrait. Needs a real photo before this goes to the client. */}
          <Image
            src="https://picsum.photos/seed/nightshift-chef-portrait/160/160"
            alt="Portrait of Priya Raghunathan"
            width={64}
            height={64}
            className="h-16 w-16 rounded-full object-cover grayscale"
          />
          <div>
            <p className="font-medium">Priya Raghunathan</p>
            <p className="text-sm text-muted">Head chef, Ossington Room</p>
          </div>
        </div>
      </div>
    </section>
  );
}
