# Photography slots

Drop images into `public/images/` with these exact names (`.avif`, `.webp`, `.jpg` or `.jpeg`). At build time the `Media` component (`components/ui/media.tsx`) detects each file and renders it with `next/image`. A missing file falls back to the drawn plate. Rebuild after adding images.

Use real photography of PrimeCore's own work, or properly licensed images. Direction: cinematic, low-saturation, cool neutrals, architectural framing, evening or after-hours light, people shown at work, never posed with thumbs up. No cartoon or bubble imagery.

| File name | Where it appears | Suggested shot |
| --- | --- | --- |
| `hero` | Homepage hero (full-bleed, replaces the building drawing) | Modern office floor or lobby at dusk, a cleaner working in the mid-ground, wide 16:9, at least 2400px |
| `service-commercial-office-cleaning` | Services card, service page | Open-plan office, clean desks, evening light |
| `service-medical-dental-clinic-cleaning` | 〃 | Bright clinic waiting area or operatory, empty |
| `service-retail-commercial-cleaning` | 〃 | Storefront glass or sales floor before opening |
| `service-janitorial-services` | 〃 | Corridor or washroom being serviced |
| `service-warehouse-industrial-office-cleaning` | 〃 | Site office or lunchroom inside an industrial unit |
| `service-common-area-maintenance` | 〃 | Commercial building lobby or elevator bank |
| `industry-offices` | Industries tabs and page | Office interior |
| `industry-healthcare-dental` | 〃 | Clinic interior |
| `industry-retail` | 〃 | Retail interior |
| `industry-commercial-properties` | 〃 | Multi-tenant building lobby or exterior |
| `industry-warehousing-industrial` | 〃 | Warehouse or industrial facility |

Images are cropped with `object-cover`, so keep the subject centred. A dark gradient overlay is applied automatically for legibility.
