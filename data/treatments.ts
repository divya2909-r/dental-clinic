import type { Treatment } from "@/lib/types";

export const treatments: Treatment[] = [
  {
    title: "Routine Dental Checkup",
    slug: "routine-checkup",
    category: "checkup",
    dentist: "Dr. Ananya Rao",
    durationMinutes: 30,
    priceFromInr: 500,
    summary:
      "A calm, thorough check of your teeth and gums to spot small problems early.",
    image: {
      src: "/routine-checkup.jpg",
      alt: "Dentist performing a routine dental checkup with a mirror under clinic lighting",
    },
    steps: [
      {
        title: "Quick conversation",
        details:
          "We ask about any sensitivity or discomfort before looking at your teeth.",
      },
      {
        title: "Tooth and gum check",
        details:
          "The dentist gently checks each tooth and your gums for early signs of wear or decay.",
      },
      {
        title: "Care plan",
        details:
          "You leave with simple home care tips and a clear explanation of next steps, if needed.",
      },
    ],
    included: [
      "Full mouth visual exam",
      "Gum health check",
      "Personal brushing and flossing advice",
    ],
  },
  {
    title: "Gentle Teeth Cleaning",
    slug: "gentle-teeth-cleaning",
    category: "cleaning",
    dentist: "Dr. Ananya Rao",
    durationMinutes: 45,
    priceFromInr: 1200,
    summary:
      "Removes everyday plaque and surface stains to leave your teeth smooth and fresh.",
    image: {
      src: "/gentle-teeth-cleaning.jpg",
      alt: "Dental professional demonstrating gentle brushing technique on a tooth model",
    },
    steps: [
      {
        title: "Plaque removal",
        details:
          "We use a gentle ultrasonic scaler to lift buildup along the gumline.",
      },
      {
        title: "Polishing",
        details:
          "Each tooth is softly polished to smooth the surface and brighten your smile.",
      },
      {
        title: "Rinse and review",
        details:
          "We finish with a fresh rinse and point out areas that need extra brushing care.",
      },
    ],
    included: [
      "Ultrasonic scaling",
      "Surface stain polishing",
      "Aftercare tips for sensitive teeth",
    ],
  },
  {
    title: "Deep Gum Cleaning",
    slug: "deep-gum-cleaning",
    category: "cleaning",
    dentist: "Dr. Meera Nair",
    durationMinutes: 60,
    priceFromInr: 2500,
    summary:
      "Targeted cleaning below the gumline to help sore or bleeding gums heal comfortably.",
    image: {
      src: "/deep-gum-cleaning.jpg",
      alt: "Gloved hands demonstrating careful cleaning along teeth and gums on a dental model",
    },
    steps: [
      {
        title: "Gum comfort prep",
        details:
          "We apply a numbing gel so your gums stay comfortable throughout the visit.",
      },
      {
        title: "Deep scaling",
        details:
          "The dentist cleans buildup tucked just beneath the gums.",
      },
      {
        title: "Healing guidance",
        details:
          "We share gentle rinse and brushing instructions to support gum recovery.",
      },
    ],
    included: [
      "Numbing gel for comfort",
      "Deep gumline cleaning",
      "Follow-up care instructions",
    ],
  },
  {
    title: "Metal Braces",
    slug: "metal-braces",
    category: "braces",
    dentist: "Dr. Vikram Menon",
    durationMinutes: 60,
    priceFromInr: 28000,
    summary:
      "Reliable, steady alignment for crowded teeth or bite concerns using modern small brackets.",
    image: {
      src: "/metal-braces.jpg",
      alt: "Close-up of metal braces brackets and wire during an orthodontic check",
    },
    steps: [
      {
        title: "Alignment assessment",
        details:
          "We review your bite and map out how your teeth will move over time.",
      },
      {
        title: "Bracket placement",
        details:
          "Small stainless-steel brackets and a thin wire are gently fitted to your teeth.",
      },
      {
        title: "Monthly adjustments",
        details:
          "Short follow-up visits keep your teeth moving smoothly toward the goal.",
      },
    ],
    included: [
      "Initial orthodontic assessment",
      "Bracket and wire fitting",
      "Braces care and cleaning kit",
    ],
  },
  {
    title: "Clear Aligners",
    slug: "clear-aligners",
    category: "braces",
    dentist: "Dr. Vikram Menon",
    durationMinutes: 45,
    priceFromInr: 55000,
    summary:
      "Removable, nearly invisible trays custom-made to straighten your smile without metal wires.",
    image: {
      src: "/clear-aligners.jpg",
      alt: "Hands holding a transparent clear dental aligner tray",
    },
    steps: [
      {
        title: "Digital smile scan",
        details:
          "We take a comfortable scan of your teeth to plan each stage of movement.",
      },
      {
        title: "Custom tray fitting",
        details:
          "You receive your first set of clear trays and learn how to wear and clean them.",
      },
      {
        title: "Progress check-ins",
        details:
          "Quick visits every few weeks confirm your smile is staying on track.",
      },
    ],
    included: [
      "Digital bite scan",
      "Custom aligner trays",
      "Storage case and cleaning guide",
    ],
  },
  {
    title: "Single Tooth Implant",
    slug: "single-tooth-implant",
    category: "implants",
    dentist: "Dr. Meera Nair",
    durationMinutes: 90,
    priceFromInr: 32000,
    summary:
      "A sturdy, natural-looking replacement for one missing tooth designed for everyday chewing.",
    image: {
      src: "/single-tooth-implant.jpg",
      alt: "Dental implant model showing a titanium post and natural-looking crown",
    },
    steps: [
      {
        title: "Consultation and planning",
        details:
          "We check the space and bone support so the replacement fits comfortably.",
      },
      {
        title: "Implant placement",
        details:
          "A small titanium post is placed gently under local anaesthesia.",
      },
      {
        title: "Crown fitting",
        details:
          "Once healed, a tooth-coloured crown is matched to your surrounding teeth.",
      },
    ],
    included: [
      "Implant consultation",
      "Titanium post placement",
      "Custom tooth-coloured crown",
    ],
  },
  { 
title: "Root Canal Treatment",
    slug: "root-canal-treatment",
    category: "checkup",
    dentist: "Dr. Ananya Rao",
    durationMinutes: 30,
    priceFromInr: 500,
    summary:
      "A calm, thorough check of your teeth and gums to spot small problems early.",
    image: {
      src: "/routine-checkup.jpg",
      alt: "Dentist performing a routine dental checkup with a mirror under clinic lighting",
    },
    steps: [
      {
        title: "Quick conversation",
        details:
          "We ask about any sensitivity or discomfort before looking at your teeth.",
      },
      {
        title: "Tooth and gum check",
        details:
          "The dentist gently checks each tooth and your gums for early signs of wear or decay.",
      },
      {
        title: "Care plan",
        details:
          "You leave with simple home care tips and a clear explanation of next steps, if needed.",
      },
    ],
    included: [
      "Full mouth visual exam",
      "Gum health check",
      "Personal brushing and flossing advice",
    ],
  }, 
];
