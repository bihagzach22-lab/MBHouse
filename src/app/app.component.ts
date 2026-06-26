import { Component, OnDestroy, OnInit } from '@angular/core';

interface Room {
  number: number;
  image: string;
  title: string;
  description: string;
  details: string[];
}

interface GalleryImage {
  src: string;
  alt: string;
}

interface FeatureItem {
  icon: string;
  title: string;
  text: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit, OnDestroy {
  readonly phoneNumber = '09065264650';
  readonly address = '752 Jose L. Briones St. / Plaridel St., Cambaro, Mandaue City';
  readonly facebookUrl = 'https://www.facebook.com/groups/1357002404364939';

  readonly heroImages: string[] = [
    'assets/images/boarding-house/room-5.jpg',
    'assets/images/boarding-house/room-4.jpg',
    'assets/images/boarding-house/room72.jpg',
    'assets/images/boarding-house/9room2.jpg',
    'assets/images/boarding-house/room-1.jpg',
    'assets/images/boarding-house/9room2.jpg',
    'assets/images/boarding-house/room7.jpg'
  ];

  currentHeroIndex = 0;
  private heroInterval: any;

  ngOnInit(): void {
    this.heroInterval = setInterval(() => {
      this.nextHeroImage();
    }, 3800);
  }

  ngOnDestroy(): void {
    if (this.heroInterval) {
      clearInterval(this.heroInterval);
    }
  }

  nextHeroImage(): void {
    this.currentHeroIndex =
      (this.currentHeroIndex + 1) % this.heroImages.length;
  }

  goToHeroImage(index: number): void {
    this.currentHeroIndex = index;
  }

  readonly rooms: Room[] = [
    {
      number: 1,
      image: 'assets/images/boarding-house/9room2.jpg',
      title: 'Boarding Room',
      description: 'Simple and practical room space for renters looking for a convenient place in Cambaro, Mandaue City.',
      details: [
        'Access to shared washing station',
        'Access to shared cooking area',
        'Access to 3 outside comfort rooms',
        'Own electric meter'
      ]
    },
    {
      number: 2,
      image: 'assets/images/boarding-house/room-3.jpg',
      title: 'Boarding Room',
      description: 'A basic boarding room suitable for students, workers, or renters who need an accessible location.',
      details: [
        'Access to shared washing station',
        'Access to shared cooking area',
        'Access to 3 outside comfort rooms',
        'Own electric meter'
      ]
    },
    {
      number: 3,
      image: 'assets/images/boarding-house/room-3.jpg',
      title: 'Boarding Room',
      description: 'Clean room area with tiled flooring and access to shared apartment facilities.',
      details: [
        'Access to shared washing station',
        'Access to shared cooking area',
        'Access to 3 outside comfort rooms',
        'Own electric meter'
      ]
    },
    {
      number: 4,
      image: 'assets/images/boarding-house/room-3.jpg',
      title: 'Boarding Room',
      description: 'Practical room for monthly rental with nearby access to common facilities.',
      details: [
        'Access to shared washing station',
        'Access to shared cooking area',
        'Access to 3 outside comfort rooms',
        'Own electric meter'
      ]
    },
    {
      number: 5,
      image: 'assets/images/boarding-house/room-3.jpg',
      title: 'Boarding Room',
      description: 'Boarding room located inside Mercy’s Boarding House with easy access to the apartment facilities.',
      details: [
        'Access to shared washing station',
        'Access to shared cooking area',
        'Access to 3 outside comfort rooms',
        'Own electric meter'
      ]
    },
    {
      number: 6,
      image: 'assets/images/boarding-house/room-3.jpg',
      title: 'Boarding Room',
      description: 'Room option with nearby access to the shared kitchen, washing area, and comfort rooms.',
      details: [
        'Access to shared washing station',
        'Access to shared cooking area',
        'Access to 3 outside comfort rooms',
        'Own electric meter'
      ]
    },
    {
      number: 7,
      image: 'assets/images/boarding-house/room-3.jpg',
      title: 'Boarding Room',
      description: 'A room option for renters who want a simple and accessible place near Cambaro landmarks.',
      details: [
        'Access to shared washing station',
        'Access to shared cooking area',
        'Access to 3 outside comfort rooms',
        'Own electric meter'
      ]
    },
    {
      number: 8,
      image: 'assets/images/boarding-house/room-3.jpg',
      title: 'Boarding Room',
      description: 'Simple boarding room setup with shared apartment facilities available for tenant use.',
      details: [
        'Access to shared washing station',
        'Access to shared cooking area',
        'Access to 3 outside comfort rooms',
        'Own electric meter'
      ]
    },
    {
      number: 9,
      image: 'assets/images/boarding-house/room-5.jpg',
      title: 'Room with Private CR and Kitchen Area',
      description: 'Room No. 9 is good for one or two persons only. This is the only room with its own comfort room and own dishwashing/kitchen area.',
      details: [
        'Good for 1 to 2 persons only',
        'Own comfort room',
        'Own dishwashing and kitchen area',
        'Own electric meter',
        'Water is charged per person'
      ]
    }
  ];

  readonly boardingGallery: GalleryImage[] = [
    { src: 'assets/images/boarding-house/room-1.jpg', alt: 'Mercy boarding house room entrance and window' },
    { src: 'assets/images/boarding-house/room7.jpg', alt: 'Mercy boarding house room wall and door' },
    { src: 'assets/images/boarding-house/room-3.jpg', alt: 'Mercy boarding house clean tiled room floor' },
    { src: 'assets/images/boarding-house/room-4.jpg', alt: 'Mercy boarding house simple room with bench' },
    { src: 'assets/images/boarding-house/9room3.jpg', alt: 'Mercy boarding house room with bathroom access' },
    { src: 'assets/images/boarding-house/room-6.jpg', alt: 'Mercy boarding house kitchen and comfort room area' },
    { src: 'assets/images/boarding-house/room-7.jpg', alt: 'Mercy boarding house kitchen and window area' }
  ];

  readonly decaImages: GalleryImage[] = [
    { src: 'assets/images/deca-homes/deca-5.jpg', alt: 'Deca Homes Sabang Danao exterior view' },
    { src: 'assets/images/deca-homes/deca-1.jpg', alt: 'Deca Homes kitchen counter area' },
    { src: 'assets/images/deca-homes/deca-3.jpg', alt: 'Deca Homes kitchen and window area' },
    { src: 'assets/images/deca-homes/deca-4.jpg', alt: 'Deca Homes stairs and tiled floor' },
    { src: 'assets/images/deca-homes/deca-6.jpg', alt: 'Deca Homes renovated room interior' },
    { src: 'assets/images/deca-homes/deca-7.jpg', alt: 'Deca Homes bedroom interior' }
  ];

  readonly features: FeatureItem[] = [
    {
      icon: '🏠',
      title: 'Boarding Rooms',
      text: 'Mercy’s Boarding House has rooms for renters looking for a practical place in Cambaro, Mandaue City.'
    },
    {
      icon: '🚿',
      title: 'Shared Facilities',
      text: 'Most rooms use the shared washing station, shared cooking area, and 3 outside comfort rooms.'
    },
    {
      icon: '🔑',
      title: 'Private Room Option',
      text: 'Room No. 9 is the only room with its own comfort room and own dishwashing/kitchen area.'
    },
    {
      icon: '⚡',
      title: 'Own Electric Meter',
      text: 'Each room has its own electric meter. Water is charged per person.'
    }
  ];
}
