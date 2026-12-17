
import type { ReactNode } from "react";

function SeoSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-[1600px] px-5 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground text-balance">
            {title}
          </h2>
          <div className="mt-5 space-y-4 text-muted-foreground leading-relaxed">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

export function CompassionateCare() {
  return (
    <SeoSection title="Compassionate Animal Rescue, Medical Care and Welfare Services">
      <p>
        The Greater Hyderabad Society for Prevention of Cruelty
        to Animals (GHSPCA) is a dedicated Animal Rescue NGO in
        Hyderabad, committed to protecting, rescuing and providing
        medical assistance to animals and birds in need.
        Established in 2008, GHSPCA has rescued, treated and
        rehabilitated over 61,000 animals and birds across India,
        working towards a safer and more compassionate environment
        for voiceless lives.
      </p>

      <p>
        With its commitment to animal welfare, GHSPCA provides
        emergency rescue assistance, ambulance services and free
        medical treatment for stray animals and birds. Our mission
        is to ensure that injured, abandoned and vulnerable animals
        receive timely care, attention and an opportunity to recover.
      </p>
    </SeoSection>
  );
}

export function HospitalCare() {
  return (
    <SeoSection title="GHSPCA Animal Hospital in Begum Bazaar, Hyderabad">
      <p>
        Our Animal Hospital in Begum Bazaar is dedicated to
        providing medical support and treatment for stray animals
        and birds. Located in Afzal Gunj, Hyderabad, the hospital
        aims to make essential veterinary care accessible to
        animals that often have no one to look after them.
      </p>

      <p>
        From initial medical assessments to treatment and recovery
        support, GHSPCA focuses on improving the quality of life of
        rescued animals. Our commitment includes veterinary care,
        wound management, emergency medical assistance and
        post-treatment support.
      </p>

      <p>
        We believe every animal deserves medical attention,
        irrespective of whether it has an owner or a home.
      </p>
    </SeoSection>
  );
}

export function AmbulanceCare() {
  return (
    <SeoSection title="24/7 Stray Animal Ambulance and Rescue Services">
      <p>
        An injured animal needs immediate attention. GHSPCA
        provides Stray Animal Ambulance Rescue Services to assist
        animals and birds facing accidents, injuries and emergency
        situations.
      </p>

      <p>
        Our rescue team responds to emergency calls and works to
        provide assistance to animals in distress. Whether it is
        an injured street dog, a bird unable to fly or a cow
        involved in a road accident, timely intervention can make
        a significant difference.
      </p>

      <p>
        If you come across an injured animal, contact GHSPCA
        for assistance.
      </p>

      <p className="font-semibold text-foreground">
        Emergency Rescue Helpline:{" "}
        <a
          href="tel:+919394578568"
          className="text-primary hover:underline"
        >
          +91 93945 78568
        </a>
      </p>
    </SeoSection>
  );
}

const services = [
  {
    name: "Pigeon Rescue Hyderabad",
    description:
      "Assistance and medical care for injured and distressed pigeons.",
  },
  {
    name: "Animal Accident Rescue",
    description:
      "Emergency assistance for animals injured in road accidents.",
  },
  {
    name: "Stray Animal Emergency Care",
    description:
      "Medical support for vulnerable street animals requiring urgent attention.",
  },
  {
    name: "Injured Cow Rescue",
    description:
      "Rescue assistance and care for cows suffering from injuries or accidents.",
  },
  {
    name: "Snake Rescue Services Hyderabad",
    description:
      "Wildlife rescue efforts to help snakes found in human-occupied areas and support their safe handling.",
  },
  {
    name: "Bird Rehabilitation Centre",
    description:
      "Rehabilitation and recovery support for rescued and injured birds, with the aim of returning suitable wildlife to their natural habitats.",
  },
];

export function AnimalRescueCare() {
  return (
    <SeoSection title="Injured Animal and Bird Rescue in Hyderabad">
      <p>
        GHSPCA works towards protecting different species through
        dedicated rescue and rehabilitation efforts. Our Injured
        Animal &amp; Bird Rescue Hyderabad initiatives include
        assistance for pigeons, street dogs, cows, buffaloes and
        various other animals and birds.
      </p>

      <p>Our rescue and welfare activities also include:</p>

      <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
        {services.map((service) => (
          <li key={service.name}>
            <h3 className="text-lg font-semibold text-foreground">
              {service.name}
            </h3>
            <p className="mt-1">{service.description}</p>
          </li>
        ))}
      </ul>

      <p>
        Through these initiatives, GHSPCA continues to work towards
        reducing animal suffering and promoting responsible
        coexistence between humans and animals.
      </p>
    </SeoSection>
  );
}

export function VeterinaryCare() {
  return (
    <SeoSection title="Veterinary Surgery and Post-Operative Care for Stray Animals">
      <p>
        Medical treatment does not end with rescue. Some injured
        animals require further veterinary attention, surgical
        intervention and supervised recovery.
      </p>

      <p>
        GHSPCA focuses on veterinary medical support, including
        Veterinary Surgery for Stray Animals wherever required.
        Proper wound care, medical monitoring and recovery
        assistance are important parts of helping rescued animals
        regain their health.
      </p>

      <p>
        Our Stray Animal Post Operative Care efforts focus on
        supporting animals after medical procedures, ensuring that
        they receive appropriate attention during their recovery
        journey.
      </p>

      <p>
        We aim to make essential medical care accessible to stray
        animals that are often neglected or left untreated due
        to a lack of resources.
      </p>
    </SeoSection>
  );
}

export function WelfareCare() {
  return (
    <SeoSection title="Animal Welfare NGO in Telangana – Working Beyond Rescue">
      <p>
        As an Animal Welfare NGO in Telangana, GHSPCA believes
        that animal protection requires more than emergency
        rescue. It also involves awareness, preventive care,
        community participation and long-term welfare initiatives.
      </p>

      <p>
        Our activities include free treatment for stray animals
        and birds, bird feeder distribution, water bowl initiatives
        and stray animal vaccination drives.
      </p>

      <p>
        With rescue and welfare operations extending beyond
        Hyderabad into multiple Indian states, GHSPCA continues
        to build awareness about compassion, responsible animal
        care and wildlife protection.
      </p>
    </SeoSection>
  );
}

export function SupportGHSPCA() {
  return (
    <SeoSection title="Support GHSPCA – Every Life Deserves a Chance">
      <p>
        Animal rescue and medical care require continuous
        community support. You can contribute by volunteering,
        supporting animal welfare programmes, spreading awareness
        or donating towards essential medical supplies and rescue
        operations.
      </p>

      <p>
        Together, we can create a community where injured animals
        receive timely help and every voiceless life is treated
        with kindness.
      </p>

      <p className="font-semibold text-foreground">
        GHSPCA – Greater Hyderabad Society for Prevention of
        Cruelty to Animals
      </p>
    </SeoSection>
  );
}
