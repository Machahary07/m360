"use client";

import { useState, useEffect } from 'react';
import { Search, Filter, Calendar, Clock, MapPin, Users, Star, Sparkles } from 'lucide-react';
import styles from './events.module.scss';

interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  price: number;
  category: 'Festival' | 'Retreat' | 'Workshop' | 'Cultural';
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  spotsLeft: number;
  image: string;
  description: string;
  isFullyBooked?: boolean;
}

const eventData: Event[] = [
  {
    id: 1,
    title: "Meditation Retreat",
    date: "Saturday, October 12, 2025",
    time: "9:00 AM - 5:00 PM",
    location: "Rumtek Monastery",
    price: 500,
    category: "Retreat",
    level: "Beginner",
    spotsLeft: 20,
    image: "/images/events.webp",
    description: "A weekend retreat focusing on deep meditation practices guided by experienced monks."
  },
  {
    id: 2,
    title: "Butter Lamp Ceremony",
    date: "Tuesday, November 5, 2025",
    time: "6:00 PM - 8:00 PM",
    location: "Tashiding Monastery",
    price: 800,
    category: "Cultural",
    level: "Intermediate",
    spotsLeft: 5,
    image: "/images/about.webp",
    description: "An evening of prayer and offering of butter lamps for peace and prosperity."
  },
  {
    id: 3,
    title: "Sacred Arts Workshop",
    date: "Sunday, December 1, 2025",
    time: "10:00 AM - 4:00 PM",
    location: "Pemayangtse Monastery",
    price: 300,
    category: "Workshop",
    level: "Advanced",
    spotsLeft: 0,
    image: "/images/archive.webp",
    description: "Learn the sacred art of thangka painting and mantra recitation with experienced teachers.",
    isFullyBooked: true
  },
  {
    id: 4,
    title: "Silent Meditation Retreat",
    date: "Tuesday, December 5, 2025",
    time: "11:00 AM - 8:00 PM",
    location: "Pemayangtse Monastery",
    price: 800,
    category: "Retreat",
    level: "Intermediate",
    spotsLeft: 17,
    image: "/images/home.webp",
    description: "A transformative 3-day silent meditation retreat in the peaceful surroundings of Pemayangtse Monastery. Learn ancient Buddhist meditation techniques under the guidance of experienced lamas."
  },
  {
    id: 5,
    title: "Thangka Painting Workshop",
    date: "Tuesday, November 28, 2025",
    time: "8:00 AM - 6:00 PM",
    location: "Enchey Monastery",
    price: 800,
    category: "Workshop",
    level: "Intermediate",
    spotsLeft: 25,
    image: "/images/booking.webp",
    description: "Learn the sacred art of Thangka painting from master artists at Enchey Monastery. This intensive workshop covers traditional techniques, symbolism, and spiritual significance of Buddhist art."
  },
  {
    id: 6,
    title: "Losar Festival Celebration",
    date: "Tuesday, November 5, 2025",
    time: "6:00 PM - 8:00 PM",
    location: "Rumtek Monastery",
    price: 800,
    category: "Festival",
    level: "Intermediate",
    spotsLeft: 8,
    image: "/images/map.webp",
    description: "Join the grand Tibetan New Year celebration at Rumtek Monastery featuring traditional mask dances, ceremonial offerings, and community feast."
  }
];

export default function EventsPage() {
  const [events, setEvents] = useState(eventData);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [levelFilter, setLevelFilter] = useState('');
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);

  // Filter events based on search and filters
  useEffect(() => {
    let filtered = [...eventData];

    if (searchTerm) {
      filtered = filtered.filter(event => 
        event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (categoryFilter) {
      filtered = filtered.filter(event => event.category === categoryFilter);
    }

    if (levelFilter) {
      filtered = filtered.filter(event => event.level === levelFilter);
    }

    setEvents(filtered);
  }, [searchTerm, categoryFilter, levelFilter]);

  const handleBookEvent = (event: Event) => {
    if (!event.isFullyBooked) {
      setSelectedEvent(event);
      setShowBookingModal(true);
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Festival': return styles.categoryFestival;
      case 'Retreat': return styles.categoryRetreat;
      case 'Workshop': return styles.categoryWorkshop;
      case 'Cultural': return styles.categoryCultural;
      default: return '';
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner': return styles.levelBeginner;
      case 'Intermediate': return styles.levelIntermediate;
      case 'Advanced': return styles.levelAdvanced;
      default: return '';
    }
  };

  const getSpotsColor = (spotsLeft: number) => {
    if (spotsLeft === 0) return styles.spotsFullyBooked;
    if (spotsLeft <= 5) return styles.spotsLow;
    if (spotsLeft <= 10) return styles.spotsMedium;
    return styles.spotsHigh;
  };

  return (
    <div className={styles.eventsPage}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <div className={styles.heroHeader}>
            <span className={styles.heroSubtitle}>
              <Sparkles size={20} />
              Sacred Celebrations
              <Sparkles size={20} />
            </span>
          </div>
          <h1 className={styles.heroTitle}>
            Monastery Events & <br />
            <span className={styles.heroTitleGradient}>Festivals</span>
          </h1>
          <p className={styles.heroDescription}>
            Join authentic spiritual celebrations, meditation retreats, and cultural festivals 
            in Sikkim's most sacred monasteries.
          </p>
          <div className={styles.heroStats}>
            <div className={styles.heroStat}>
              <div className={styles.heroStatNumber}>12+</div>
              <div className={styles.heroStatLabel}>Sacred Events</div>
            </div>
            <div className={styles.heroStat}>
              <div className={styles.heroStatNumber}>5</div>
              <div className={styles.heroStatLabel}>Upcoming</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className={styles.filterSection}>
        <div className={styles.filterContainer}>
          <div className={styles.searchInput}>
            <Search size={20} />
            <input
              type="text"
              placeholder="Search events, locations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select 
            className={styles.filterSelect}
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="">All Categories</option>
            <option value="Festival">Festival</option>
            <option value="Retreat">Retreat</option>
            <option value="Workshop">Workshop</option>
            <option value="Cultural">Cultural</option>
          </select>
          <select 
            className={styles.filterSelect}
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value)}
          >
            <option value="">All Levels</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>
      </section>

      {/* Events Grid */}
      <section className={styles.eventsSection}>
        <div className={styles.eventsContainer}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Upcoming Sacred Events</h2>
            <p className={styles.sectionDescription}>
              Experience the spiritual richness of Sikkim through authentic monastery events and festivals.
            </p>
          </div>

          <div className={styles.eventsGrid}>
            {events.map(event => (
              <div key={event.id} className={styles.eventCard}>
                <div className={styles.eventImage}>
                  <img src={event.image} alt={event.title} />
                  <div className={styles.eventBadges}>
                    <span className={`${styles.categoryBadge} ${getCategoryColor(event.category)}`}>
                      {event.category}
                    </span>
                    <span className={styles.priceBadge}>₹{event.price}</span>
                  </div>
                  <span className={`${styles.levelBadge} ${getLevelColor(event.level)}`}>
                    {event.level.toUpperCase()}
                  </span>
                </div>
                
                <div className={styles.eventContent}>
                  <h3 className={styles.eventTitle}>{event.title}</h3>
                  <p className={styles.eventDescription}>{event.description}</p>
                  
                  <div className={styles.eventDetails}>
                    <div className={styles.eventDetail}>
                      <Calendar size={16} />
                      {event.date}
                    </div>
                    <div className={styles.eventDetail}>
                      <Clock size={16} />
                      {event.time}
                    </div>
                    <div className={styles.eventDetail}>
                      <MapPin size={16} />
                      {event.location}
                    </div>
                    <div className={`${styles.eventDetail} ${getSpotsColor(event.spotsLeft)}`}>
                      <Users size={16} />
                      {event.isFullyBooked ? 'Fully Booked' : `${event.spotsLeft} spots left`}
                    </div>
                  </div>
                  
                  <button 
                    className={`${styles.bookButton} ${event.isFullyBooked ? styles.bookButtonDisabled : ''}`}
                    onClick={() => handleBookEvent(event)}
                    disabled={event.isFullyBooked}
                  >
                    {event.isFullyBooked ? 'Fully Booked' : 'Book Now'}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {events.length === 0 && (
            <div className={styles.noResults}>
              <p>No events found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>

      {/* Booking Modal */}
      {showBookingModal && selectedEvent && (
        <div className={styles.modal} onClick={() => setShowBookingModal(false)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h3>Book Event</h3>
              <button onClick={() => setShowBookingModal(false)}>×</button>
            </div>
            
            <div className={styles.eventSummary}>
              <img src={selectedEvent.image} alt={selectedEvent.title} />
              <div>
                <h4>{selectedEvent.title}</h4>
                <p>Date: {selectedEvent.date}</p>
                <p>Time: {selectedEvent.time}</p>
                <p>Location: {selectedEvent.location}</p>
              </div>
            </div>

            <form className={styles.bookingForm}>
              <div className={styles.formGroup}>
                <label>Full Name *</label>
                <input type="text" placeholder="Enter your full name" required />
              </div>

              <div className={styles.formGroup}>
                <label>Email *</label>
                <input type="email" placeholder="you@example.com" required />
              </div>

              <div className={styles.formGroup}>
                <label>Phone Number *</label>
                <input type="tel" placeholder="+91 98765 43210" required />
              </div>

              <div className={styles.formGroup}>
                <label>Number of Tickets *</label>
                <select defaultValue="1">
                  <option value="1">1 Ticket</option>
                  <option value="2">2 Tickets</option>
                  <option value="3">3 Tickets</option>
                  <option value="4">4 Tickets</option>
                  <option value="5">5 Tickets</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label>Special Requests (Optional)</label>
                <textarea placeholder="Any dietary requirements, accessibility needs, or special requests..."></textarea>
              </div>

              <div className={styles.priceSummary}>
                <span>Total Amount:</span>
                <span>₹{selectedEvent.price}</span>
              </div>

              <div className={styles.formActions}>
                <button type="button" className={styles.cancelButton} onClick={() => setShowBookingModal(false)}>
                  Cancel
                </button>
                <button type="submit" className={styles.confirmButton}>
                  Confirm Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
