import carDetailingImage from '../assets/images/service-car-detailing.jpg'
import homeScrubbingImage from '../assets/images/service-home-scrubbing.jpg'
import officeCleaningImage from '../assets/images/service-office-cleaning.jpg'

const services = [
  {
    id: 'car-detailing',
    title: 'Car Detailing',
    image: carDetailingImage,
    alt: 'Detailer polishing the paint of a dark blue car',
    source: 'https://unsplash.com/photos/a-person-polishing-a-dark-blue-car-with-a-cloth-69clCDJbqrs',
  },
  {
    id: 'home-scrubbing',
    title: 'Home Scrubbing',
    image: homeScrubbingImage,
    alt: 'Person cleaning a kitchen counter beside a sink',
    source: 'https://unsplash.com/photos/a-woman-is-cleaning-a-kitchen-sink-with-a-rag-SqOMDOQb3ws',
  },
  {
    id: 'office-cleaning',
    title: 'Office Cleaning',
    image: officeCleaningImage,
    alt: 'Cleaner vacuuming the carpet in a modern office',
    source: 'https://unsplash.com/photos/a-man-in-yellow-gloves-vacuums-a-carpeted-office-floor-CVcIMnH_7so',
  },
]

export default services
