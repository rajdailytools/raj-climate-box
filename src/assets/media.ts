import heroTech3dImg from './images/hero_weather_tech_3d_1797875727724.jpg';
import bannerLiveGlobe3dImg from './images/banner_live_globe_3d_1797875797316.jpg';
import bannerClimateEnergy3dImg from './images/banner_climate_energy_3d_1797875731588.jpg';
import heroEarthImg from './images/hero_earth_climate_1796546674351.jpg';
import heroNatureImg from './images/hero_weather_nature_1796546678106.jpg';
import heroDataVizImg from './images/hero_climate_dataviz_1796546678583.jpg';
import articleOceanImg from './images/article_ocean_currents_1796546679989.jpg';
import articleRenewableImg from './images/article_renewable_solar_1796546683602.jpg';
import articleGlacierImg from './images/article_glacier_climate_1796546686387.jpg';

export const SITE_MEDIA = {
  heroTech3d: {
    src: heroTech3dImg,
    alt: 'Futuristic 3D weather-tech illustration featuring a glowing weather dashboard laptop, air quality smartphone gauge, rain clouds, lightning, sunbeams, and green mountain landscape',
    caption: 'Illustrative preview artwork — live readings load inside tools',
  },
  bannerLiveGlobe3d: {
    src: bannerLiveGlobe3dImg,
    alt: '3D illuminated planet Earth wrapped in cyan orbital rings, fluffy clouds, and warm golden sun on a deep midnight blue and purple backdrop',
    caption: 'Global Live Weather & Forecast Coverage',
  },
  bannerClimateEnergy3d: {
    src: bannerClimateEnergy3dImg,
    alt: '3D clean energy illustration showing white wind turbines, solar panels, emerald green hills, golden sun, and climate data bars',
    caption: 'Climate Data & Clean Energy Insights',
  },
  heroEarth: {
    src: heroEarthImg,
    alt: 'Planet Earth observed from orbit showing deep blue oceans, vegetated continents, atmospheric cloud systems, and warm sunlit curvature',
    caption: 'Earth Observation & Planetary Atmosphere',
  },
  heroNature: {
    src: heroNatureImg,
    alt: 'Alpine mountain range and glacial valley lake under shifting weather clouds with sunbeams breaking through atmospheric mist',
    caption: 'Mountain Meteorology & Weather Fronts',
  },
  heroDataViz: {
    src: heroDataVizImg,
    alt: 'Scientific global climate visualization showing ocean circulation currents, sea surface temperature patterns, and atmospheric pressure isobars',
    caption: 'Global Circulation & Thermal Telemetry',
  },
  articleOcean: {
    src: articleOceanImg,
    alt: 'Aerial view of deep ocean-blue and turquoise coastal currents meeting emerald shelf waters under clear sunlit skies',
  },
  articleRenewable: {
    src: articleRenewableImg,
    alt: 'Solar photovoltaic arrays and modern wind turbines across emerald coastal hills under cumulus clouds in morning light',
  },
  articleGlacier: {
    src: articleGlacierImg,
    alt: 'Sunlit polar glacial ice shelf meeting deep teal ocean water with climate field researchers observing coastal ice melt',
  },
} as const;
