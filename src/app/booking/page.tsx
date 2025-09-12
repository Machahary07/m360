"use client";

import { useState } from 'react';
import { Calendar, Clock, MapPin, Users, Star, CreditCard, Shield, CheckCircle, ArrowLeft } from 'lucide-react';
import styles from './booking.module.scss';

interface BookingData {
  fullName: string;
  email: string;
  phone: string;
  tickets: number;
  specialRequests: string;
}

interface EventData {
  title: string;
  date: string;
  time: string;
  location: string;
  price: number;
  image: string;
}

const sampleEvent: EventData = {
  title: "Meditation Retreat",
  date: "Saturday, October 12, 2025",
  time: "9:00 AM - 5:00 PM",
  location: "Rumtek Monastery",
  price: 500,
  image: "/images/events.webp"
};

export default function BookingPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [bookingData, setBookingData] = useState<BookingData>({
    fullName: '',
    email: '',
    phone: '',
    tickets: 1,
    specialRequests: ''
  });

  const [event] = useState<EventData>(sampleEvent);

  const handleInputChange = (field: keyof BookingData, value: string | number) => {
    setBookingData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const validateStep1 = () => {
    return bookingData.fullName.trim() !== '' &&
           bookingData.email.trim() !== '' &&
           bookingData.phone.trim() !== '';
  };

  const handleNextStep = () => {
    if (currentStep === 1 && validateStep1()) {
      setCurrentStep(2);
    } else if (currentStep === 2) {
      setCurrentStep(3);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsConfirmed(true);
  };

  const totalAmount = event.price * bookingData.tickets;

  if (isConfirmed) {
    return (
      <div className={styles.bookingPage}>
        <div className={styles.container}>
          <div className={styles.confirmationCard}>
            <div className={styles.confirmationIcon}>
              <CheckCircle size={64} />
            </div>
            <h1 className={styles.confirmationTitle}>Booking Confirmed!</h1>
            <p className={styles.confirmationMessage}>
              Thank you for booking <strong>{event.title}</strong>. 
              Your reservation has been confirmed.
            </p>
            <div className={styles.confirmationDetails}>
              <div className={styles.confirmationDetail}>
                <span className={styles.label}>Booking ID:</span>
                <span className={styles.value}>MB-{Date.now().toString().slice(-6)}</span>
              </div>
              <div className={styles.confirmationDetail}>
                <span className={styles.label}>Total Amount:</span>
                <span className={styles.value}>₹{totalAmount}</span>
              </div>
              <div className={styles.confirmationDetail}>
                <span className={styles.label}>Email:</span>
                <span className={styles.value}>{bookingData.email}</span>
              </div>
            </div>
            <p className={styles.confirmationNote}>
              A confirmation email has been sent to your email address with all the details.
            </p>
            <button 
              className={styles.backToEventsBtn}
              onClick={() => window.location.href = '/events'}
            >
              <ArrowLeft size={20} />
              Back to Events
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.bookingPage}>
      <div className={styles.container}>
        <div className={styles.bookingCard}>
          {/* Header */}
          <div className={styles.header}>
            <button 
              className={styles.backBtn}
              onClick={() => window.history.back()}
            >
              <ArrowLeft size={20} />
              Back
            </button>
            <h1 className={styles.title}>Book Event</h1>
            <div className={styles.stepIndicator}>
              Step {currentStep} of 3
            </div>
          </div>

          {/* Progress Bar */}
          <div className={styles.progressBar}>
            <div 
              className={styles.progressFill} 
              style={{ width: `${(currentStep / 3) * 100}%` }}
            ></div>
          </div>

          {/* Event Summary */}
          <div className={styles.eventSummary}>
            <img src={event.image} alt={event.title} className={styles.eventImage} />
            <div className={styles.eventDetails}>
              <h3 className={styles.eventTitle}>{event.title}</h3>
              <div className={styles.eventInfo}>
                <div className={styles.infoItem}>
                  <Calendar size={16} />
                  <span>{event.date}</span>
                </div>
                <div className={styles.infoItem}>
                  <Clock size={16} />
                  <span>{event.time}</span>
                </div>
                <div className={styles.infoItem}>
                  <MapPin size={16} />
                  <span>{event.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Step Content */}
          <div className={styles.stepContent}>
            {currentStep === 1 && (
              <div className={styles.step}>
                <h2 className={styles.stepTitle}>Personal Information</h2>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Full Name *</label>
                  <input
                    type="text"
                    className={styles.input}
                    placeholder="Enter your full name"
                    value={bookingData.fullName}
                    onChange={(e) => handleInputChange('fullName', e.target.value)}
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Email Address *</label>
                  <input
                    type="email"
                    className={styles.input}
                    placeholder="you@example.com"
                    value={bookingData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Phone Number *</label>
                  <input
                    type="tel"
                    className={styles.input}
                    placeholder="+91 98765 43210"
                    value={bookingData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    required
                  />
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className={styles.step}>
                <h2 className={styles.stepTitle}>Booking Details</h2>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Number of Tickets</label>
                  <select
                    className={styles.select}
                    value={bookingData.tickets}
                    onChange={(e) => handleInputChange('tickets', parseInt(e.target.value))}
                  >
                    {[1, 2, 3, 4, 5].map(num => (
                      <option key={num} value={num}>
                        {num} Ticket{num > 1 ? 's' : ''}
                      </option>
                    ))}
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Special Requests (Optional)</label>
                  <textarea
                    className={styles.textarea}
                    placeholder="Any dietary requirements, accessibility needs, or special requests..."
                    rows={4}
                    value={bookingData.specialRequests}
                    onChange={(e) => handleInputChange('specialRequests', e.target.value)}
                  />
                </div>

                <div className={styles.pricingBreakdown}>
                  <h3 className={styles.pricingTitle}>Pricing Breakdown</h3>
                  <div className={styles.pricingItem}>
                    <span>Ticket Price (₹{event.price} × {bookingData.tickets})</span>
                    <span>₹{event.price * bookingData.tickets}</span>
                  </div>
                  <div className={styles.pricingItem}>
                    <span>Service Fee</span>
                    <span>₹0</span>
                  </div>
                  <div className={`${styles.pricingItem} ${styles.total}`}>
                    <span>Total Amount</span>
                    <span>₹{totalAmount}</span>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className={styles.step}>
                <h2 className={styles.stepTitle}>Review & Confirm</h2>
                
                <div className={styles.reviewSection}>
                  <h3 className={styles.reviewSectionTitle}>Personal Details</h3>
                  <div className={styles.reviewItem}>
                    <span className={styles.reviewLabel}>Name:</span>
                    <span className={styles.reviewValue}>{bookingData.fullName}</span>
                  </div>
                  <div className={styles.reviewItem}>
                    <span className={styles.reviewLabel}>Email:</span>
                    <span className={styles.reviewValue}>{bookingData.email}</span>
                  </div>
                  <div className={styles.reviewItem}>
                    <span className={styles.reviewLabel}>Phone:</span>
                    <span className={styles.reviewValue}>{bookingData.phone}</span>
                  </div>
                </div>

                <div className={styles.reviewSection}>
                  <h3 className={styles.reviewSectionTitle}>Booking Details</h3>
                  <div className={styles.reviewItem}>
                    <span className={styles.reviewLabel}>Event:</span>
                    <span className={styles.reviewValue}>{event.title}</span>
                  </div>
                  <div className={styles.reviewItem}>
                    <span className={styles.reviewLabel}>Date & Time:</span>
                    <span className={styles.reviewValue}>{event.date}, {event.time}</span>
                  </div>
                  <div className={styles.reviewItem}>
                    <span className={styles.reviewLabel}>Location:</span>
                    <span className={styles.reviewValue}>{event.location}</span>
                  </div>
                  <div className={styles.reviewItem}>
                    <span className={styles.reviewLabel}>Tickets:</span>
                    <span className={styles.reviewValue}>{bookingData.tickets}</span>
                  </div>
                  {bookingData.specialRequests && (
                    <div className={styles.reviewItem}>
                      <span className={styles.reviewLabel}>Special Requests:</span>
                      <span className={styles.reviewValue}>{bookingData.specialRequests}</span>
                    </div>
                  )}
                </div>

                <div className={styles.paymentSection}>
                  <div className={styles.paymentHeader}>
                    <CreditCard size={24} />
                    <span>Secure Payment</span>
                  </div>
                  <div className={styles.totalAmount}>
                    <span>Total Amount: ₹{totalAmount}</span>
                  </div>
                  <div className={styles.securityNote}>
                    <Shield size={16} />
                    <span>Your payment information is secure and encrypted</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div className={styles.footer}>
            {currentStep > 1 && (
              <button 
                className={styles.prevBtn}
                onClick={handlePrevStep}
              >
                Previous
              </button>
            )}
            
            {currentStep < 3 ? (
              <button 
                className={`${styles.nextBtn} ${currentStep === 1 && !validateStep1() ? styles.disabled : ''}`}
                onClick={handleNextStep}
                disabled={currentStep === 1 && !validateStep1()}
              >
                Next Step
              </button>
            ) : (
              <button 
                className={`${styles.confirmBtn} ${isSubmitting ? styles.loading : ''}`}
                onClick={handleSubmit}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Processing...' : `Confirm Booking (₹${totalAmount})`}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
