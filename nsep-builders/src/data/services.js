import { asset } from '../utils/asset';

export const services = [
  { id: 'residential', title: 'Residential Construction', image: asset('images/exterior-1.jpg'),
    description: 'Independent houses, villas and multi-floor homes built to your plan and budget.' },
  { id: 'commercial', title: 'Commercial Construction', image: asset('images/service-commercial.svg'),
    description: 'Offices, retail spaces and commercial buildings planned for everyday use.' },
  { id: 'planning', title: 'Building Planning and Design', image: asset('images/service-planning.svg'),
    description: 'Layout planning and design support to turn your requirements into a buildable plan.' },
  { id: 'renovation', title: 'Renovation and Remodeling', image: asset('images/service-renovation.svg'),
    description: 'Upgrade, extend or restore existing buildings with minimal disruption.' },
  { id: 'interior-exterior', title: 'Interior and Exterior Works', image: asset('images/interior-1.jpg'),
    description: 'Finishing, flooring, painting, elevations and detailing inside and out.' },
  { id: 'consultation', title: 'Construction Consultation', image: asset('images/service-consultation.svg'),
    description: 'Practical guidance on feasibility, budgeting and construction decisions before you commit.' },
];
