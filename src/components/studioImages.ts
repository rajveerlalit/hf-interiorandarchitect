import heroLivingRoom from '../assets/images/hero_living_room_1798447120400.jpg';
import modularKitchen from '../assets/images/portfolio_modular_kitchen_1798447122528.jpg';
import diningLounge from '../assets/images/portfolio_dining_lounge_1798447122488.jpg';
import masterBedroom from '../assets/images/portfolio_master_bedroom_1798447120391.jpg';
import executiveOffice from '../assets/images/portfolio_executive_office_1798447122708.jpg';
import architecturalElevation from '../assets/images/portfolio_architectural_elevation_1798447122678.jpg';

export const BUNDLED_HERO_IMAGE = heroLivingRoom;

export const BUNDLED_PROJECT_IMAGES: Record<string, string> = {
  'courtyard-living-suite': heroLivingRoom,
  'greige-walnut-kitchen': modularKitchen,
  'travertine-dining-salon': diningLounge,
  'serene-master-suite': masterBedroom,
  'boutique-executive-studio': executiveOffice,
  'atrium-foyer-architecture': architecturalElevation,
};
