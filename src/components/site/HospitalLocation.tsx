
import { MapPin } from "lucide-react";

const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(
    "GHSPCA Multi-Speciality Animal Hospital and Shelter, 9FC9+G96, Muslim Jung Bridge, Shakar Bazaar, Afzal Gunj, Hyderabad, Telangana 500012"
  );

export function HospitalLocation() {
  return (
    <section className="border-t border-border bg-cream py-12">
      <div className="mx-auto max-w-[1600px] px-5 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">

        <div>
          <h2 className="text-2xl md:text-3xl font-semibold text-foreground">
            Visit GHSPCA
          </h2>

          <p className="mt-3 text-muted-foreground leading-relaxed">
            Muslim Jung Bridge, Shakar Bazaar, Afzal Gunj,
            Hyderabad, Telangana – 500012
          </p>

          <p className="mt-2 text-muted-foreground">
            24/7 Emergency Helpline:{" "}
            <a
              href="tel:+919394578568"
              className="font-semibold text-primary"
            >
              +91 93945 78568
            </a>
          </p>

          <p className="mt-2 font-medium text-foreground">
            Free Treatment Available for Stray Animals and Birds.
          </p>
        </div>

        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground hover:bg-primary/90 transition"
        >
          <MapPin className="h-5 w-5" />
          Open in Google Maps
        </a>

      </div>
    </section>
  );
}
